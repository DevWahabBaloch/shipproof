import '../model.dart';
import '../project.dart';

String _noSqlComments(String s) =>
    s.replaceAll(RegExp(r'--[^\n]*'), '');

List<Finding> checkBackend(Project p) => [
      ..._firebaseRules(p),
      ..._databaseRules(p),
      ..._supabase(p),
    ];

List<Finding> _firebaseRules(Project p) {
  final out = <Finding>[];
  for (final file in p.where((f) => f.endsWith('.rules'))) {
    final raw = p.read(file);
    if (raw == null || !raw.contains('service ')) continue;
    final src = stripComments(raw);
    // Track which `match` block each `allow` sits in.
    final token = RegExp(r'match\s+((?:\{[^}]*\}|[^\s{])+)\s*\{|\{|\}|allow\s+([a-z,\s]+?)\s*(?::\s*if\s+([^;{}]+?))?\s*;');
    final stack = <String?>[];
    for (final m in token.allMatches(src)) {
      if (m.group(1) != null) {
        stack.add(m.group(1));
      } else if (m.group(0) == '{') {
        stack.add(null);
      } else if (m.group(0) == '}') {
        if (stack.isNotEmpty) stack.removeLast();
      } else {
        final ops = m.group(2)!;
        final cond = (m.group(3) ?? 'true').trim();
        final writes = RegExp('write|create|update|delete').hasMatch(ops);
        final recursive = stack.any((s) => s != null && s.contains('=**}'));
        Finding add(String id, Severity s, String title, String why) => Finding(
            id, s, title, why,
            'Scope access to the owner, e.g. `allow read, write: if request.auth != null && request.auth.uid == userId;`, then test the rules in the Firebase emulator.',
            file: file, line: lineOf(src, m.start));
        if (cond == 'true') {
          if (writes) {
            out.add(add('BE001', Severity.critical, 'Security rules let anyone write',
                'Any person on the internet can change or delete this data without opening your app.'));
          } else {
            out.add(add('BE002', recursive ? Severity.high : Severity.medium, 'Security rules let anyone read',
                'Anyone can download this data. Fine only if it is meant to be public.'));
          }
        } else if (recursive && RegExp(r'^request\.auth(\.uid)?\s*!=\s*null$').hasMatch(cond)) {
          out.add(add('BE003', Severity.high, 'Any signed-in user can access everything',
              'Anyone can create an account and then reach every other user\'s data.'));
        }
      }
    }
  }
  return out;
}

List<Finding> _databaseRules(Project p) {
  final out = <Finding>[];
  for (final file in p.where((f) => f.endsWith('database.rules.json'))) {
    final src = stripComments(p.read(file) ?? '');
    final m = RegExp(r'"\.write"\s*:\s*(true|"true")').firstMatch(src);
    if (m != null) {
      out.add(Finding('BE001', Severity.critical, 'Realtime Database lets anyone write',
          'Any person on the internet can change or delete this data.',
          'Replace `true` with an auth and ownership check such as "auth != null && auth.uid === \$uid".',
          file: file, line: lineOf(src, m.start)));
    }
  }
  return out;
}

List<Finding> _supabase(Project p) {
  final sql = p.where((f) => f.startsWith('supabase/migrations/') && f.endsWith('.sql')).toList();
  if (sql.isEmpty) return const [];
  String table(String raw) {
    final t = raw.replaceAll('"', '').toLowerCase();
    return t.contains('.') ? t : 'public.$t';
  }

  const name = r'((?:"?\w+"?\.)?"?\w+"?)';
  final create = RegExp('create\\s+table\\s+(?:if\\s+not\\s+exists\\s+)?$name\\s*\\(', caseSensitive: false);
  final enable = RegExp('alter\\s+table\\s+(?:if\\s+exists\\s+)?(?:only\\s+)?$name\\s+enable\\s+row\\s+level\\s+security', caseSensitive: false);
  final drop = RegExp('drop\\s+table\\s+(?:if\\s+exists\\s+)?$name', caseSensitive: false);
  final created = <String, (String, int)>{};
  final enabled = <String>{};
  for (final file in sql) {
    final src = _noSqlComments(p.read(file) ?? '');
    for (final m in drop.allMatches(src)) {
      created.remove(table(m.group(1)!));
    }
    for (final m in create.allMatches(src)) {
      created[table(m.group(1)!)] = (file, lineOf(src, m.start));
    }
    enabled.addAll(enable.allMatches(src).map((m) => table(m.group(1)!)));
  }
  return [
    for (final e in created.entries)
      if (e.key.startsWith('public.') && !enabled.contains(e.key))
        Finding('BE004', Severity.critical, 'Table ${e.key} has no Row Level Security in migrations',
            'The anon key inside your app can read and write every row of this table.',
            'Add `alter table ${e.key} enable row level security;` and policies that restrict rows to their owner. Check the dashboard too, in case it was enabled by hand.',
            file: e.value.$1, line: e.value.$2),
  ];
}
