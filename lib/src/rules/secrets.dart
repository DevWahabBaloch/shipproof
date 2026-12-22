import 'dart:convert';

import '../model.dart';
import '../project.dart';

final _patterns = <(String, RegExp)>[
  ('Anthropic API key', RegExp(r'sk-ant-[A-Za-z0-9_\-]{24,}')),
  ('OpenAI API key', RegExp(r'\bsk-(?:proj-|svcacct-)?[A-Za-z0-9_\-]{32,}')),
  ('Stripe secret key', RegExp(r'\b[sr]k_live_[A-Za-z0-9]{20,}')),
  ('AWS access key', RegExp(r'\bAKIA[0-9A-Z]{16}\b')),
  ('GitHub token', RegExp(r'\b(?:ghp_[A-Za-z0-9]{36}|github_pat_\w{40,})')),
  ('private key', RegExp(r'-----BEGIN (?:RSA |EC )?PRIVATE KEY-----\s*(?:\\n)?[A-Za-z0-9+/]{20}')),
  ('Supabase secret key', RegExp(r'\bsb_secret_[A-Za-z0-9_\-]{20,}')),
];
final _jwt = RegExp(r'eyJ[A-Za-z0-9_\-]{10,}\.(eyJ[A-Za-z0-9_\-]{10,})\.[A-Za-z0-9_\-]{10,}');
final _googleKey = RegExp(r'\bAIza[0-9A-Za-z_\-]{35}');

bool _isServiceRole(String payload) {
  try {
    final json = utf8.decode(base64Url.decode(base64Url.normalize(payload)));
    return (jsonDecode(json) as Map)['role'] == 'service_role';
  } catch (_) {
    return false;
  }
}

/// Paths (relative) that get packaged inside the released app.
Set<String> bundledFiles(Project p) {
  final out = <String>{};
  for (final asset in p.pubspec.assets) {
    if (asset.endsWith('/')) {
      out.addAll(p.where((f) =>
          f.startsWith(asset) && !f.substring(asset.length).contains('/')));
    } else if (p.exists(asset)) {
      out.add(asset);
    }
  }
  return out;
}

List<Finding> checkSecrets(Project p) {
  final out = <Finding>[];
  final bundled = bundledFiles(p);
  final textual = RegExp(r'\.(json|ya?ml|txt|env|properties|xml|pem|key|cfg|ini|toml)$|(^|/)\.env[\w.\-]*$');
  final sources = <String, String>{
    ...p.dartSources,
    for (final f in bundled.where(textual.hasMatch))
      if (p.read(f) case final s?) f: s,
  };

  sources.forEach((file, src) {
    void add(String kind, int offset) => out.add(Finding(
          'SEC001',
          Severity.critical,
          'Hardcoded $kind ships inside the app',
          'Anyone can unpack your APK or IPA, read this value and use it at your expense.',
          'Revoke this key now, then call the service from your own backend or an Edge/Cloud Function so the key never reaches the device.',
          file: file,
          line: lineOf(src, offset),
        ));
    for (final (kind, re) in _patterns) {
      final m = re.firstMatch(src);
      if (m != null) add(kind, m.start);
    }
    for (final m in _jwt.allMatches(src)) {
      if (_isServiceRole(m.group(1)!)) {
        add('Supabase service_role key', m.start);
        break;
      }
    }
    final g = _googleKey.firstMatch(src);
    if (g != null && !file.endsWith('firebase_options.dart') && !file.endsWith('google-services.json')) {
      out.add(Finding(
        'SEC008',
        Severity.medium,
        'Google API key in app code',
        'Firebase client keys are public by design, but a Gemini or Maps key without restrictions can be billed to you by anyone.',
        'In Google Cloud Console restrict the key to your app and to the APIs it needs. Move AI keys behind a backend.',
        file: file,
        line: lineOf(src, g.start),
      ));
    }
  });

  for (final f in bundled) {
    if (RegExp(r'(^|/)\.env[\w.\-]*$|\.env$').hasMatch(f) && !f.endsWith('.example')) {
      out.add(Finding(
        'SEC002',
        Severity.high,
        'Environment file is bundled as an app asset',
        'Every value in it is readable by anyone who downloads the app. Loading it with flutter_dotenv does not hide it.',
        'Keep only public values in this file. Move secrets to a backend and rotate any that already shipped.',
        file: f,
      ));
    }
  }

  final ignore = [p.read('.gitignore'), p.read('android/.gitignore')].nonNulls.join('\n');
  for (final f in p.where((f) => f.endsWith('.jks') || f.endsWith('.keystore') || f == 'android/key.properties')) {
    final name = f.split('/').last;
    if (name == 'debug.keystore') continue;
    final ext = name.split('.').last;
    final covered = ignore.split('\n').map((l) => l.trim()).any((l) =>
        l == name || l == f || l == '*.$ext' || l == '**/*.$ext' || l == '**/$name' || l == 'key.properties' && name == l);
    if (!covered) {
      out.add(Finding(
        'SEC009',
        Severity.high,
        'Signing material is not covered by .gitignore',
        'If it reaches a repository, others can sign builds as you.',
        'Add $name to .gitignore, remove it from git history if it was committed, and keep an offline backup.',
        file: f,
      ));
    }
  }
  return out;
}
