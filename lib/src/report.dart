import 'dart:convert';

import 'model.dart';

Map<Severity, int> countBySeverity(List<Finding> f) => {
      for (final s in Severity.values) s: f.where((x) => x.severity == s).length,
    };

/// File names come from the scanned project, so keep control codes off the terminal.
String _clean(String s) => s.replaceAll(RegExp(r'[\x00-\x1f\x7f-\x9f]'), '?');

String terminalReport(List<Finding> findings, {bool color = false}) {
  final b = StringBuffer();
  const codes = {Severity.critical: 31, Severity.high: 33, Severity.medium: 36, Severity.low: 90};
  for (final f in findings) {
    final tag = f.severity.name.toUpperCase().padRight(8);
    b.writeln('${color ? '\x1b[${codes[f.severity]}m$tag\x1b[0m' : tag} ${f.id}  ${_clean(f.title)}');
    if (f.file != null) b.writeln('         ${_clean(f.location)}');
    b.writeln('         ${f.why}');
    b.writeln();
  }
  final c = countBySeverity(findings);
  b.writeln(findings.isEmpty
      ? 'No known release blockers found. Static checks cannot prove an app is secure.'
      : '${c[Severity.critical]} critical, ${c[Severity.high]} high, ${c[Severity.medium]} medium, ${c[Severity.low]} low');
  return b.toString();
}

String jsonReport(List<Finding> findings) => const JsonEncoder.withIndent('  ')
    .convert({'findings': [for (final f in findings) f.toJson()]});

String htmlReport(List<Finding> findings, {required String appName, required DateTime date}) {
  String e(Object? v) => const HtmlEscape().convert('$v');
  final c = countBySeverity(findings);
  final prompt = StringBuffer('Fix these release issues in this Flutter app. '
      'Fix one at a time, run the tests after each, and show proof.\n');
  for (final (i, f) in findings.indexed) {
    prompt.writeln('${i + 1}. [${f.severity.name}] ${f.title}'
        '${f.file == null ? '' : ' (${_clean(f.location)})'}: ${f.fix}');
  }
  return '''
<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'">
<title>Launch report - ${e(appName)}</title>
<style>
body{font:16px/1.5 system-ui,sans-serif;max-width:760px;margin:2rem auto;padding:0 1rem;color:#16181d}
h1{margin-bottom:0}.sum{display:flex;gap:1rem;flex-wrap:wrap;margin:1.5rem 0}
.sum div{border:1px solid #ddd;border-radius:8px;padding:.5rem 1rem}
article{border:1px solid #ddd;border-left-width:6px;border-radius:8px;padding:0 1rem;margin:1rem 0}
.critical{border-left-color:#c62828}.high{border-left-color:#ef6c00}.medium{border-left-color:#0277bd}.low{border-left-color:#888}
code,pre{background:#f4f4f5;border-radius:4px;overflow-wrap:anywhere}pre{padding:1rem;white-space:pre-wrap}
</style></head><body>
<h1>Launch readiness: ${e(appName)}</h1>
<p>Generated ${e(date.toIso8601String().substring(0, 10))} by shipproof. Static checks only; this is not a penetration test or a guarantee of store approval.</p>
<div class="sum">${Severity.values.map((s) => '<div><strong>${c[s]}</strong> ${s.name}</div>').join()}</div>
${findings.map((f) => '''
<article class="${f.severity.name}">
<h3>${e(f.title)}</h3>
<p><strong>${f.severity.name.toUpperCase()}</strong> · ${f.id}${f.file == null ? '' : ' · <code>${e(f.location)}</code>'}</p>
<p>${e(f.why)}</p><p><strong>Fix:</strong> ${e(f.fix)}</p>
</article>''').join()}
${findings.isEmpty ? '<p>No known release blockers found.</p>' : '<h2>Fix prompt for your coding agent</h2><pre>${e(prompt)}</pre>'}
</body></html>
''';
}
