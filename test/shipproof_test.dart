import 'dart:convert';
import 'dart:io';

import 'package:shipproof/src/cli.dart';
import 'package:shipproof/src/license.dart';
import 'package:shipproof/src/model.dart';
import 'package:shipproof/src/project.dart';
import 'package:shipproof/src/report.dart';
import 'package:shipproof/src/scanner.dart';
import 'package:test/test.dart';

const _pubspec = '''
name: demo
dependencies:
  flutter:
    sdk: flutter
''';

late Directory tmp;

void write(String path, String content) => File('${tmp.path}/$path')
  ..createSync(recursive: true)
  ..writeAsStringSync(content);

List<Finding> run_() => scan(Project.load(tmp.path), ignore: {'QA001'});
Set<String> ids() => run_().map((f) => f.id).toSet();

// Assembled at runtime so secret scanners do not flag this repository.
final openAiKey = 'sk-proj-${'a1B2' * 10}';
final stripeKey = 'sk_live_${'a1B2' * 6}';
String jwt(String role) {
  String b(Object o) => base64Url.encode(utf8.encode(jsonEncode(o))).replaceAll('=', '');
  return '${b({'alg': 'HS256'})}.${b({'iss': 'supabase', 'role': role})}.${'s' * 30}';
}

void main() {
  setUp(() {
    tmp = Directory.systemTemp.createTempSync('shipproof');
    write('pubspec.yaml', _pubspec);
  });
  tearDown(() => tmp.deleteSync(recursive: true));

  test('empty app is clean', () => expect(run_(), isEmpty));

  group('secrets', () {
    test('finds keys and never echoes them', () {
      write('lib/a.dart', "const a = '$openAiKey';\nconst b = '$stripeKey';");
      final found = run_();
      expect(found.map((f) => f.id), ['SEC001', 'SEC001']);
      final everything = terminalReport(found) + jsonReport(found) + htmlReport(found, appName: 'x', date: DateTime(2026));
      expect(everything, isNot(contains(openAiKey)));
      expect(everything, isNot(contains(stripeKey)));
    });
    test('ignores commented-out keys', () {
      write('lib/a.dart', "// '$openAiKey'\n/* '$stripeKey' */");
      expect(run_(), isEmpty);
    });
    test('service_role JWT is flagged, anon is not', () {
      write('lib/a.dart', "const k = '${jwt('anon')}';");
      expect(run_(), isEmpty);
      write('lib/a.dart', "const k = '${jwt('service_role')}';");
      expect(ids(), {'SEC001'});
    });
    test('firebase_options Google key is expected', () {
      write('lib/firebase_options.dart', "const k = 'AIza${'b' * 35}';");
      expect(run_(), isEmpty);
    });
    test('bundled .env', () {
      write('pubspec.yaml', '$_pubspec\nflutter:\n  assets:\n    - .env\n');
      write('.env', 'OPENAI=$openAiKey');
      expect(ids(), {'SEC001', 'SEC002'});
    });
    test('unbundled .env is fine', () {
      write('.env', 'OPENAI=$openAiKey');
      expect(run_(), isEmpty);
    });
    test('keystore must be ignored by git', () {
      write('android/key.properties', 'x');
      expect(ids(), {'SEC009'});
      write('android/.gitignore', 'key.properties\n');
      expect(run_(), isEmpty);
    });
  });

  group('backend rules', () {
    String rules(String body) => "service cloud.firestore {\n match /databases/{database}/documents {\n $body\n }\n}";
    test('open write', () {
      write('firestore.rules', rules('match /{document=**} { allow read, write: if true; }'));
      expect(ids(), {'BE001'});
    });
    test('public read is lower severity', () {
      write('firestore.rules', rules('match /posts/{id} { allow read: if true; }'));
      expect(run_().single.severity, Severity.medium);
    });
    test('any signed-in user on everything', () {
      write('firestore.rules', rules('match /{document=**} { allow read, write: if request.auth != null; }'));
      expect(ids(), {'BE003'});
    });
    test('owner rules and commented rules pass', () {
      write('firestore.rules', rules('// allow write: if true;\n match /u/{id} { allow read, write: if request.auth != null && request.auth.uid == id; }'));
      expect(run_(), isEmpty);
    });
    test('realtime database', () {
      write('database.rules.json', '{"rules":{".read":false,".write":true}}');
      expect(ids(), {'BE001'});
    });
    test('supabase RLS across migrations', () {
      write('supabase/migrations/1.sql', 'create table public.notes (id int);\ncreate table if not exists "todos"(id int);\ncreate table private.x(id int);');
      write('supabase/migrations/2.sql', 'alter table notes enable row level security;');
      final f = run_().single;
      expect(f.title, contains('public.todos'));
    });
  });

  group('network', () {
    test('disabled TLS and http URL', () {
      write('lib/a.dart', "void f(c) { c.badCertificateCallback = (cert, host, port) => true; }\nconst u = 'http://api.acme.com/v1';");
      expect(ids(), {'SEC004', 'SEC005'});
    });
    test('localhost and comments pass', () {
      write('lib/a.dart', "const u = 'http://localhost:8080';\n// http://acme.com");
      expect(run_(), isEmpty);
    });
  });

  group('android', () {
    const main = 'android/app/src/main/AndroidManifest.xml';
    test('missing INTERNET only when nothing else adds it', () {
      write('pubspec.yaml', '$_pubspec  dio: ^5.0.0\n');
      write(main, '<manifest></manifest>');
      expect(ids(), {'AND003'});
      write('pubspec.yaml', '$_pubspec  dio: ^5.0.0\n  firebase_core: any\n');
      expect(run_(), isEmpty);
    });
    test('default template gradle', () {
      write('android/app/build.gradle.kts', '''
android {
  defaultConfig {
    applicationId = "com.example.demo"
    targetSdk = 34
  }
  buildTypes {
    release {
      signingConfig = signingConfigs.getByName("debug")
    }
  }
}''');
      final f = run_();
      expect(f.map((x) => x.id).toSet(), {'AND004', 'AND005', 'AND006'});
      expect(f.firstWhere((x) => x.id == 'AND004').line, 8);
    });
    test('release falling back to the debug key warns until key.properties exists', () {
      for (final expression in const [
        'signingConfigs.findByName("release")\n ?: signingConfigs.getByName("debug")',
        'if (props.exists()) signingConfigs.getByName("release") else signingConfigs.getByName("debug")',
      ]) {
        write('android/app/build.gradle.kts', 'android { buildTypes { release {\n signingConfig = $expression\n } } }');
        expect(ids(), {'AND007'}, reason: expression);
      }
      write('.gitignore', 'key.properties');
      write('android/key.properties', 'keyAlias=upload');
      expect(run_(), isEmpty);
    });
    test('debug buildType using debug key is fine', () {
      write('android/app/build.gradle', 'android { buildTypes { debug { signingConfig signingConfigs.debug }\n release { signingConfig signingConfigs.release } } }');
      expect(run_(), isEmpty);
    });
  });

  test('ios usage descriptions and ATS', () {
    write('pubspec.yaml', '$_pubspec  camera: any\n');
    write('ios/Runner/Info.plist', '<dict><key>NSAllowsArbitraryLoads</key><true/></dict>');
    expect(ids(), {'IOS001', 'IOS002'});
  });

  test('account deletion', () {
    write('pubspec.yaml', '$_pubspec  firebase_auth: any\n');
    write('lib/a.dart', 'f() => auth.createUserWithEmailAndPassword();');
    expect(ids(), {'REL001'});
    write('lib/b.dart', 'g() => auth.currentUser!.delete();');
    expect(run_(), isEmpty);
  });

  group('cli', () {
    late StringBuffer out, err;
    setUp(() {
      out = StringBuffer();
      err = StringBuffer();
    });
    Future<int> cli(List<String> a, {LicenseStatus status = LicenseStatus.valid}) =>
        run(a, out: out, err: err, env: {}, license: (_) async => status);

    test('exit codes', () async {
      write('lib/a.dart', "const u = 'http://acme.com';");
      expect(await cli([tmp.path, '--ignore', 'qa001']), 0);
      expect(await cli([tmp.path, '--fail-on', 'medium']), 1);
      expect(await cli([tmp.path, '--fail-on', 'bogus']), 2);
      expect(await cli([tmp.path, '--fail-on']), 2);
      expect(await cli([tmp.path, '--nope']), 2);
      expect(await cli(['${tmp.path}/missing']), 2);
    });
    test('json is parseable', () async {
      await cli([tmp.path, '--json']);
      expect((jsonDecode(out.toString()) as Map)['findings'], hasLength(1));
    });
    test('html needs a valid license', () async {
      final file = '${tmp.path}/r.html';
      expect(await cli([tmp.path, '--html', file]), 2);
      expect(await cli([tmp.path, '--html', file, '--license', 'K'], status: LicenseStatus.invalid), 2);
      expect(File(file).existsSync(), isFalse);
      expect(await cli([tmp.path, '--html', file, '--license', 'K']), 0);
      expect(File(file).readAsStringSync(), contains('Launch readiness'));
    });
    test('html escapes project-controlled text', () {
      final html = htmlReport([Finding('X', Severity.low, '<script>', 'w', 'f', file: '"><img>')], appName: '<b>', date: DateTime(2026));
      expect(html, isNot(contains('<script>')));
      expect(html, isNot(contains('<img>')));
      expect(html, isNot(contains('<b>')));
    });
  });

  group('license client (local fake server)', () {
    late HttpServer server;
    var status = 200;
    Object body = {};
    setUp(() async {
      server = await HttpServer.bind('127.0.0.1', 0);
      server.listen((r) async {
        await r.drain<void>();
        r.response.statusCode = status;
        r.response.write(jsonEncode(body));
        await r.response.close();
      });
    });
    tearDown(() => server.close(force: true));
    Future<LicenseStatus> check() => checkLicense('k', organizationId: 'org', baseUrl: 'http://127.0.0.1:${server.port}');

    test('statuses', () async {
      status = 200;
      body = {'status': 'granted', 'organization_id': 'org', 'expires_at': null};
      expect(await check(), LicenseStatus.valid);
      body = {'status': 'granted', 'organization_id': 'org', 'expires_at': '2020-01-01T00:00:00Z'};
      expect(await check(), LicenseStatus.invalid);
      body = {'status': 'granted', 'organization_id': 'other'};
      expect(await check(), LicenseStatus.invalid);
      status = 404;
      expect(await check(), LicenseStatus.invalid);
      status = 500;
      expect(await check(), LicenseStatus.unreachable);
      expect(await checkLicense('k', organizationId: ''), LicenseStatus.notOnSale);
    });
  });
  test('a project held in memory, as in the browser, scans like one on disk', () {
    const root = 'demo/leaky_app';
    final paths = <String>[];
    final contents = <String, String>{};
    for (final f in Directory(root).listSync(recursive: true).whereType<File>()) {
      final path = f.path.substring(root.length + 1).replaceAll(r'\', '/');
      paths.add(path);
      contents[path] = f.readAsStringSync();
    }
    List<Object?> json(Project p) => [for (final f in scan(p)) f.toJson()];
    final inMemory = Project.fromMemory('leaky_app', paths, contents);
    expect(json(inMemory), json(Project.load(root)));
    expect(() => Project.fromMemory('x', ['readme.md'], {}),
        throwsA(isA<ProjectException>()));
  });
}
