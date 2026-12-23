// Fills in the launch details. Safe to run again.
//
//   dart run tool/configure.dart --github USER --contact you@example.com
//       [--holder "Your Name"]
import 'dart:io';

final _formats = <String, RegExp>{
  '--github': RegExp(r'^[A-Za-z0-9](?:[A-Za-z0-9\-]{0,38})$'),
  '--contact': RegExp(r'^[\w.+\-]+@[\w\-]+(\.[\w\-]+)+$'),
  '--holder': RegExp(r'^[^<>"\n\r\\$]{2,80}$'),
};

void main(List<String> args) {
  final values = <String, String>{};
  for (var i = 0; i < args.length; i += 2) {
    final format = _formats[args[i]];
    if (format == null || i + 1 >= args.length || !format.hasMatch(args[i + 1])) {
      stderr.writeln('Invalid or missing value for ${args[i]}. See the top of this file.');
      exit(2);
    }
    values[args[i]] = args[i + 1];
  }
  if (values.isEmpty) {
    stderr.writeln('Nothing to do. See the top of this file.');
    exit(2);
  }

  void edit(String path, RegExp pattern, String Function(Match) replace) {
    final file = File(path);
    final before = file.readAsStringSync();
    if (!pattern.hasMatch(before)) {
      stderr.writeln('Could not find the expected line in $path.');
      exit(1);
    }
    file.writeAsStringSync(before.replaceAllMapped(pattern, replace));
    stdout.writeln('updated $path');
  }

  if (values['--github'] case final user?) {
    final repo = 'https://github.com/$user/shipproof';
    edit('pubspec.yaml', RegExp(r'^(version: .*\n)(repository: .*\n)?', multiLine: true),
        (m) => '${m[1]}repository: $repo\n');
    edit('README.md', RegExp(r'uses: [\w\-]+/shipproof@'), (_) => 'uses: $user/shipproof@');
  }
  if (values['--contact'] case final mail?) {
    final link = RegExp(r'mailto:(REPLACE_WITH_CONTACT|[\w.+\-]+@[\w.\-]+)');
    edit('site/index.html', link, (_) => 'mailto:$mail');
    edit('site/index.html', RegExp(r'(<a class="mail" href="mailto:[^"]*">)[^<]*'),
        (m) => '${m[1]}$mail');
    edit('site/terms.html', RegExp(r'(<a id="contact" href="mailto:)[^"]*(">)[^<]*'),
        (m) => '${m[1]}$mail${m[2]}$mail');
  }
  if (values['--holder'] case final name?) {
    edit('LICENSE', RegExp(r'^Copyright \(c\) (\d{4}) .*$', multiLine: true),
        (m) => 'Copyright (c) ${m[1]} $name');
  }
}
