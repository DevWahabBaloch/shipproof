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
body{font:16px/1.55 system-ui,sans-serif;max-width:760px;margin:0 auto;padding:0 16px 48px;color:#14233b;background:#f4fbff}
h1{margin:0 -16px;padding:40px 24px 8px;background:#bfe6ff;color:#0d2b45;border-radius:0 0 0 0;font-size:2rem;line-height:1.15}
h1+p{margin:0 -16px;padding:0 24px 28px;background:#bfe6ff;color:#33546e;border-bottom:6px solid #ff7a1a}
.sum{display:flex;gap:12px;flex-wrap:wrap;margin:24px 0}.sum div{background:#fff;border-radius:8px;padding:8px 18px}.sum strong{font-size:1.7rem;display:block}
article{background:#fff;border-left:8px solid;border-radius:8px;padding:0 18px;margin:16px 0;animation:in .5s both}
article:nth-of-type(2){animation-delay:.08s}article:nth-of-type(3){animation-delay:.16s}article:nth-of-type(n+4){animation-delay:.24s}
@keyframes in{from{opacity:0;transform:translateX(-24px)}}
.critical{border-left-color:#b4291f}.high{border-left-color:#e8702a}.medium{border-left-color:#c28a00}.low{border-left-color:#8894ac}
code,pre{background:#e4e8f0;border-radius:4px;overflow-wrap:anywhere}pre{padding:16px;white-space:pre-wrap}
@media(prefers-reduced-motion:reduce){article{animation:none}}@media print{article{animation:none}}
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
