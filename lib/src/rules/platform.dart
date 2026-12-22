import '../model.dart';
import '../project.dart';

const minPlayTargetSdk = 36; // Play requirement since 31 Aug 2026.

String _noXmlComments(String s) => s.replaceAllMapped(
    RegExp(r'<!--[\s\S]*?-->'), (m) => '\n' * '\n'.allMatches(m[0]!).length);

List<Finding> checkAndroid(Project p) {
  final out = <Finding>[];
  const manifestPath = 'android/app/src/main/AndroidManifest.xml';
  final manifest = _noXmlComments(p.read(manifestPath) ?? '');
  void flag(String pattern, String id, Severity s, String title, String why, String fix) {
    final m = RegExp(pattern).firstMatch(manifest);
    if (m != null) {
      out.add(Finding(id, s, title, why, fix, file: manifestPath, line: lineOf(manifest, m.start)));
    }
  }

  flag(r'android:debuggable\s*=\s*"true"', 'AND001', Severity.critical, 'Release manifest is debuggable',
      'Play rejects debuggable builds, and others can inspect the running app.', 'Remove android:debuggable.');
  flag(r'android:usesCleartextTraffic\s*=\s*"true"', 'AND002', Severity.high, 'Cleartext HTTP is allowed app-wide',
      'Any request can silently go out unencrypted.', 'Remove usesCleartextTraffic, or limit it to specific hosts with a network security config.');

  final deps = p.pubspec.dependencies;
  final usesHttp = deps.any(const {'http', 'dio', 'chopper', 'graphql', 'graphql_flutter', 'web_socket_channel', 'socket_io_client'}.contains);
  // These plugins declare INTERNET in their own manifest, which gets merged in.
  final merged = deps.any((d) => d.startsWith('firebase_') || d.startsWith('cloud_') ||
      const {'google_mobile_ads', 'webview_flutter', 'video_player', 'google_maps_flutter', 'flutter_inappwebview', 'connectivity_plus', 'sentry_flutter'}.contains(d));
  if (manifest.isNotEmpty && usesHttp && !merged && !manifest.contains('android.permission.INTERNET')) {
    out.add(Finding('AND003', Severity.critical, 'INTERNET permission missing from the release manifest',
        'Networking works in debug and fails for every user of the release build.',
        'Add <uses-permission android:name="android.permission.INTERNET"/> to the main AndroidManifest.xml.',
        file: manifestPath));
  }

  for (final gradle in const ['android/app/build.gradle.kts', 'android/app/build.gradle']) {
    final raw = p.read(gradle);
    if (raw == null) continue;
    final src = stripComments(raw);
    final release = _block(src, RegExp(r'buildTypes\s*\{'));
    if (release != null) {
      final rel = _block(release.$2, RegExp(r'''(?:\brelease|getByName\(\s*["']release["']\s*\))\s*\{'''));
      const debugKey = r'''signingConfigs\.(?:debug\b|(?:getByName|findByName)\(\s*["']debug["'])''';
      final m = rel == null ? null : RegExp('signingConfig\\b[\\s\\S]*?($debugKey)').firstMatch(rel.$2);
      // Another signing config beside the debug one means debug is only a fallback.
      final fallback = m != null && RegExp('''signingConfigs\\.(?!debug\\b|(?:getByName|findByName)\\(\\s*["']debug)\\w''').hasMatch(rel!.$2);
      if (fallback) {
        if (!p.exists('android/key.properties')) {
          out.add(Finding('AND007', Severity.medium, 'Release build falls back to the debug key',
              'android/key.properties is missing, so a release built from this copy is likely debug-signed and Google Play will reject it.',
              'Create android/key.properties for your upload keystore, or make the release build fail when it is missing.',
              file: gradle, line: lineOf(src, release.$1 + rel.$1 + m.start)));
        }
      } else if (m != null) {
        out.add(Finding('AND004', Severity.high, 'Release build is signed with the debug key',
            'Google Play rejects the upload, and you cannot publish updates.',
            'Create an upload keystore, load it from android/key.properties and use it in buildTypes.release.',
            file: gradle, line: lineOf(src, release.$1 + rel!.$1 + m.start)));
      }
    }
    final id = RegExp(r'''applicationId\s*=?\s*["']com\.example\.''').firstMatch(src);
    if (id != null) {
      out.add(Finding('AND005', Severity.high, 'Application ID still uses com.example',
          'Google Play does not accept com.example packages, and the ID cannot change after the first release.',
          'Set applicationId to a domain you control, and update namespace and iOS bundle id to match.',
          file: gradle, line: lineOf(src, id.start)));
    }
    final sdk = RegExp(r'targetSdk(?:Version)?\s*=?\s*(\d+)').firstMatch(src);
    if (sdk != null && int.parse(sdk[1]!) < minPlayTargetSdk) {
      out.add(Finding('AND006', Severity.high, 'targetSdk ${sdk[1]} is below Google Play\'s minimum of $minPlayTargetSdk',
          'Play Console will refuse new releases.',
          'Set targetSdk to $minPlayTargetSdk (or use flutter.targetSdkVersion on a current Flutter) and retest permissions and edge-to-edge layout.',
          file: gradle, line: lineOf(src, sdk.start)));
    }
    break;
  }
  return out;
}

/// Body of the first brace block opened by [open], with its offset.
(int, String)? _block(String src, RegExp open) {
  final m = open.firstMatch(src);
  if (m == null) return null;
  var depth = 1;
  for (var i = m.end; i < src.length; i++) {
    if (src[i] == '{') depth++;
    if (src[i] == '}' && --depth == 0) return (m.end, src.substring(m.end, i));
  }
  return (m.end, src.substring(m.end));
}

const _usageKeys = <String, List<String>>{
  'image_picker': ['NSPhotoLibraryUsageDescription'],
  'camera': ['NSCameraUsageDescription'],
  'mobile_scanner': ['NSCameraUsageDescription'],
  'geolocator': ['NSLocationWhenInUseUsageDescription'],
  'record': ['NSMicrophoneUsageDescription'],
  'speech_to_text': ['NSSpeechRecognitionUsageDescription', 'NSMicrophoneUsageDescription'],
  'local_auth': ['NSFaceIDUsageDescription'],
  'flutter_contacts': ['NSContactsUsageDescription'],
  'flutter_blue_plus': ['NSBluetoothAlwaysUsageDescription'],
};

List<Finding> checkIos(Project p) {
  const plistPath = 'ios/Runner/Info.plist';
  final raw = p.read(plistPath);
  if (raw == null) return const [];
  final plist = _noXmlComments(raw);
  final out = <Finding>[];
  for (final e in _usageKeys.entries) {
    if (!p.pubspec.dependencies.contains(e.key)) continue;
    for (final key in e.value) {
      if (!plist.contains('<key>$key</key>')) {
        out.add(Finding('IOS001', Severity.critical, '${e.key} is used but $key is missing',
            'App Store Connect rejects builds with a missing purpose string, and iOS terminates the app if the permission is requested without one.',
            'Add $key to Info.plist with a sentence explaining why the app needs this access.',
            file: plistPath));
      }
    }
  }
  final ats = RegExp(r'<key>NSAllowsArbitraryLoads</key>\s*<true\s*/>').firstMatch(plist);
  if (ats != null) {
    out.add(Finding('IOS002', Severity.high, 'App Transport Security is disabled',
        'All traffic may go out unencrypted and App Review asks for a justification.',
        'Remove NSAllowsArbitraryLoads or replace it with per-domain exceptions.',
        file: plistPath, line: lineOf(plist, ats.start)));
  }
  return out;
}
