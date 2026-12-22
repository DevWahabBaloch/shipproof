import '../model.dart';
import '../project.dart';

List<Finding> checkNetwork(Project p) {
  final out = <Finding>[];
  final badCert = RegExp(r'badCertificateCallback\s*=\s*(?:\([^)]*\)|\w+)\s*(?:=>\s*true\b|\{\s*return\s+true\s*;)');
  final http = RegExp(r'''["']http://(?!localhost|127\.|10\.|192\.168\.|0\.0\.0\.0|\[::1\]|www\.w3\.org|schemas\.|\$)[\w\-]+\.[\w\-.]+''');
  p.dartSources.forEach((file, src) {
    for (final m in badCert.allMatches(src)) {
      out.add(Finding('SEC004', Severity.critical, 'TLS certificate checks are disabled',
          'Anyone on the same Wi-Fi can read and alter your users\' traffic, including passwords.',
          'Delete the badCertificateCallback override. If a test server needs it, guard it with kDebugMode.',
          file: file, line: lineOf(src, m.start)));
    }
    final m = http.firstMatch(src);
    if (m != null) {
      out.add(Finding('SEC005', Severity.medium, 'Unencrypted http:// URL',
          'Traffic can be read or modified, and release builds on Android and iOS block cleartext by default.',
          'Switch the endpoint to https://.',
          file: file, line: lineOf(src, m.start)));
    }
  });
  return out;
}
