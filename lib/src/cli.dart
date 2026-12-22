import 'dart:io';

import 'license.dart';
import 'model.dart';
import 'project.dart';
import 'report.dart';
import 'scanner.dart';

const usage = '''
shipproof - pre-launch checks for Flutter apps. Your code never leaves this machine.

Usage: shipproof [path] [options]

  --json              Machine-readable output
  --fail-on <level>   Exit 1 at this severity or worse: critical (default), high, medium, low, none
  --ignore <IDs>      Comma-separated rule ids to skip
  --html <file>       (Pro) Client-ready report with a fix prompt for your coding agent
  --license <key>     Pro license key (or set SHIPPROOF_LICENSE)
  -h, --help

Exit codes: 0 passed, 1 issues at --fail-on level, 2 usage or setup error.''';

/// Returns the process exit code.
Future<int> run(
  List<String> args, {
  StringSink? out,
  StringSink? err,
  Map<String, String>? env,
  Future<LicenseStatus> Function(String)? license,
}) async {
  final o = out ?? stdout, e = err ?? stderr;
  final environment = env ?? Platform.environment;
  var path = '.', failOn = 'critical';
  var json = false;
  String? html, key = environment['SHIPPROOF_LICENSE'];
  final ignore = <String>{};

  final rest = [...args];
  var paths = 0;
  while (rest.isNotEmpty) {
    final a = rest.removeAt(0);
    String? value() => rest.isEmpty || rest.first.startsWith('--') ? null : rest.removeAt(0);
    String? v;
    switch (a) {
      case '-h' || '--help':
        o.writeln(usage);
        return 0;
      case '--json':
        json = true;
      case '--fail-on' || '--ignore' || '--html' || '--license':
        v = value();
        if (v == null) {
          e.writeln('$a needs a value.');
          return 2;
        }
        if (a == '--fail-on') failOn = v;
        if (a == '--ignore') ignore.addAll(v.split(',').map((s) => s.trim().toUpperCase()));
        if (a == '--html') html = v;
        if (a == '--license') key = v;
      case 'scan' when paths == 0:
        break;
      default:
        if (a.startsWith('-') || ++paths > 1) {
          e.writeln('Unknown argument: $a\n\n$usage');
          return 2;
        }
        path = a;
    }
  }
  final levels = [...Severity.values.map((s) => s.name), 'none'];
  if (!levels.contains(failOn)) {
    e.writeln('--fail-on must be one of ${levels.join(', ')}.');
    return 2;
  }

  final Project project;
  try {
    project = Project.load(path);
  } on ProjectException catch (x) {
    e.writeln(x.message);
    return 2;
  }
  if (!project.isFlutter) {
    e.writeln('"$path" is not a Flutter app (no flutter dependency in pubspec.yaml).');
    return 2;
  }

  final findings = scan(project, ignore: ignore);
  o.write(json ? '${jsonReport(findings)}\n' : terminalReport(findings, color: out == null && stdout.supportsAnsiEscapes));

  var licenseProblem = false;
  if (html != null) {
    final status = key == null || key.isEmpty ? null : await (license ?? checkLicense)(key);
    if (status == LicenseStatus.valid) {
      final name = Directory(path).absolute.uri.pathSegments.lastWhere((s) => s.isNotEmpty && s != '.', orElse: () => 'app');
      try {
        File(html).writeAsStringSync(htmlReport(findings, appName: name, date: DateTime.now()));
        e.writeln('Report written to $html');
      } on FileSystemException catch (x) {
        e.writeln('Could not write $html: ${x.message}');
        return 2;
      }
    } else {
      licenseProblem = true;
      e.writeln(switch (status) {
        null => 'The HTML report is a Pro feature. Pass --license <key>.',
        LicenseStatus.notOnSale => 'Pro is not on sale in this build yet.',
        LicenseStatus.unreachable => 'Could not reach the license server. Check your connection and retry.',
        _ => 'That license key is not valid or has expired.',
      });
    }
  }

  final failed = failOn != 'none' && findings.any((f) => f.severity.index <= Severity.values.byName(failOn).index);
  return failed ? 1 : (licenseProblem ? 2 : 0);
}
