/// The scanner as the website runs it. Compiled to site/scanner.js with:
///   dart compile js -O2 --no-source-maps -o site/scanner.js web/scan.dart
library;

import 'dart:convert';
import 'dart:js_interop';

import 'package:shipproof/src/project.dart';
import 'package:shipproof/src/report.dart';
import 'package:shipproof/src/scanner.dart';

@JS('shipproofScan')
external set _shipproofScan(JSFunction f);

/// Takes `{name, paths, contents}` as JSON and returns findings or an error.
String _run(String input) {
  try {
    final data = jsonDecode(input) as Map<String, Object?>;
    final project = Project.fromMemory(
      data['name'] as String,
      (data['paths'] as List).cast<String>(),
      (data['contents'] as Map).cast<String, String>(),
    );
    if (!project.isFlutter) {
      return jsonEncode({'error': 'This is not a Flutter app: pubspec.yaml has no flutter dependency.'});
    }
    final findings = scan(project);
    return jsonEncode({
      'findings': [for (final f in findings) f.toJson()],
      'report': htmlReport(findings, appName: project.root, date: DateTime.now()),
    });
  } on ProjectException catch (e) {
    return jsonEncode({'error': e.message});
  }
}

void main() {
  _shipproofScan = ((JSString input) => _run(input.toDart).toJS).toJS;
}
