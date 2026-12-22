import 'dart:convert';
import 'dart:io';

/// Read-only view of a Flutter app. Nothing in the project is ever executed.
class Project {
  Project._(this.root, this.files);

  final String root;

  /// Project-relative paths using forward slashes.
  final List<String> files;

  static const _skipDirs = {
    '.git', '.dart_tool', 'build', 'Pods', '.symlinks', 'ephemeral',
    'node_modules', '.gradle', '.idea', '.fvm', 'example', 'test_driver',
  };
  static const _maxBytes = 1024 * 1024;

  static Project load(String path) {
    final dir = Directory(path);
    if (!File('${dir.path}/pubspec.yaml').existsSync()) {
      throw ProjectException('No pubspec.yaml in "$path". '
          'Point shipproof at the root of a Flutter app.');
    }
    final files = <String>[];
    void walk(Directory d, String prefix) {
      final List<FileSystemEntity> entries;
      try {
        entries = d.listSync(followLinks: false);
      } on FileSystemException {
        return;
      }
      for (final e in entries) {
        final name = e.uri.pathSegments.lastWhere((s) => s.isNotEmpty);
        if (e is Directory) {
          if (!_skipDirs.contains(name)) walk(e, '$prefix$name/');
        } else if (e is File) {
          files.add('$prefix$name');
        }
      }
    }

    walk(dir, '');
    files.sort();
    return Project._(dir.path, files);
  }

  bool exists(String relative) => File('$root/$relative').existsSync();

  /// Returns null for missing, oversized or unreadable files.
  String? read(String relative) {
    final f = File('$root/$relative');
    try {
      if (!f.existsSync() || f.lengthSync() > _maxBytes) return null;
      return utf8.decode(f.readAsBytesSync(), allowMalformed: true);
    } on FileSystemException {
      return null;
    }
  }

  Iterable<String> where(bool Function(String) test) => files.where(test);

  late final Pubspec pubspec = Pubspec.parse(read('pubspec.yaml') ?? '');

  bool get isFlutter => pubspec.dependencies.contains('flutter');

  /// Dart sources under lib/ with comments blanked out (line numbers kept).
  late final Map<String, String> dartSources = {
    for (final p
        in where((p) => p.startsWith('lib/') && p.endsWith('.dart')))
      if (read(p) case final src?) p: stripComments(src),
  };
}

class ProjectException implements Exception {
  ProjectException(this.message);
  final String message;
  @override
  String toString() => message;
}

/// The few parts of pubspec.yaml the rules need.
class Pubspec {
  Pubspec(this.dependencies, this.assets);

  final Set<String> dependencies;
  final List<String> assets;

  static Pubspec parse(String source) {
    final deps = <String>{};
    final assets = <String>[];
    var section = '';
    var inAssets = false;
    for (final raw in const LineSplitter().convert(source)) {
      final line = raw.replaceFirst(RegExp(r'(^|\s)#.*$'), '').trimRight();
      if (line.isEmpty) continue;
      final indent = line.length - line.trimLeft().length;
      final text = line.trim();
      if (indent == 0 && !text.startsWith('-')) {
        section = text.split(':').first;
        inAssets = false;
      } else if (section == 'dependencies' && indent == 2) {
        deps.add(text.split(':').first);
      } else if (section == 'flutter') {
        if (text == 'assets:') {
          inAssets = true;
        } else if (inAssets && text.startsWith('-')) {
          var v = text.substring(1).trim().replaceAll(RegExp('["\']'), '');
          if (v.startsWith('path:')) v = v.substring(5).trim();
          assets.add(v);
        } else if (!text.startsWith('-') && indent <= 2) {
          inAssets = false;
        }
      }
    }
    return Pubspec(deps, assets);
  }
}

/// Blanks `//` and `/* */` comments while leaving string literals intact.
String stripComments(String src) {
  final out = StringBuffer();
  String? quote; // active string delimiter
  var raw = false;
  var i = 0;
  while (i < src.length) {
    final c = src[i];
    if (quote != null) {
      if (!raw && c == r'\' && i + 1 < src.length) {
        out.write(src.substring(i, i + 2));
        i += 2;
      } else if (src.startsWith(quote, i)) {
        out.write(quote);
        i += quote.length;
        quote = null;
      } else {
        // An unterminated single-line string must not swallow the file.
        if (c == '\n' && quote.length == 1) quote = null;
        out.write(c);
        i++;
      }
    } else if (src.startsWith('//', i)) {
      while (i < src.length && src[i] != '\n') {
        i++;
      }
    } else if (src.startsWith('/*', i)) {
      final end = src.indexOf('*/', i + 2);
      final stop = end < 0 ? src.length : end + 2;
      out.write('\n' * '\n'.allMatches(src.substring(i, stop)).length);
      i = stop;
    } else if (c == '"' || c == "'") {
      raw = i > 0 && src[i - 1] == 'r';
      quote = src.startsWith(c * 3, i) ? c * 3 : c;
      out.write(quote);
      i += quote.length;
    } else {
      out.write(c);
      i++;
    }
  }
  return out.toString();
}

int lineOf(String source, int offset) =>
    '\n'.allMatches(source.substring(0, offset)).length + 1;
