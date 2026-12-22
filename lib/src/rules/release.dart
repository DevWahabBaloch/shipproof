import '../model.dart';
import '../project.dart';

List<Finding> checkRelease(Project p) {
  final out = <Finding>[];
  final deps = p.pubspec.dependencies;
  final code = p.dartSources.values.join('\n');

  if (deps.contains('firebase_auth') || deps.contains('supabase_flutter') || deps.contains('firebase_ui_auth')) {
    final signsUp = RegExp(r'createUserWithEmailAndPassword|\.signUp\(|signInWithCredential|signInWithOAuth|signInWithIdToken|RegisterScreen|SignInScreen').hasMatch(code);
    final deletes = RegExp(r'delete_?(?:my_?)?(?:account|user)|(?:currentUser|user)[!?]?\s*\.delete\(|deleteUser\(|DeleteAccountButton|ProfileScreen\(', caseSensitive: false).hasMatch(code);
    if (signsUp && !deletes) {
      out.add(Finding('REL001', Severity.high, 'Sign-up exists but no account deletion was found',
          'Apple (guideline 5.1.1(v)) and Google Play both require users to be able to delete their account.',
          'Add an in-app "Delete account" action that removes the auth user and their data, plus a web deletion link for the Play listing.'));
    }
  }

  if (!p.files.any((f) => f.startsWith('test/') && f.endsWith('_test.dart'))) {
    out.add(Finding('QA001', Severity.medium, 'The app has no tests',
        'Each change, especially an AI-generated one, can break things nobody notices until users do.',
        'Start with tests for sign-in, payments and whatever loses data when it breaks.'));
  }

  var prints = 0;
  String? first;
  int? firstLine;
  p.dartSources.forEach((file, src) {
    for (final m in RegExp(r'(?<![\w.])print\(').allMatches(src)) {
      prints++;
      first ??= file;
      firstLine ??= lineOf(src, m.start);
    }
  });
  if (prints > 0) {
    out.add(Finding('QA002', Severity.low, '$prints print() call(s) left in lib/',
        'print() still writes to device logs in release builds and can leak tokens or personal data.',
        'Use debugPrint behind kDebugMode or a logger that is silent in release.',
        file: first, line: firstLine));
  }
  return out;
}
