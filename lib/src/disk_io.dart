import 'dart:convert';
import 'dart:io';

import 'project.dart';

Project loadFromDisk(String path) {
  final dir = Directory(path);
  if (!File('${dir.path}/pubspec.yaml').existsSync()) {
    throw ProjectException.noPubspec(path);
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
        if (!Project.skipDirs.contains(name)) walk(e, '$prefix$name/');
      } else if (e is File) {
        files.add('$prefix$name');
      }
    }
  }

  walk(dir, '');
  files.sort();

  String? read(String relative) {
    final f = File('${dir.path}/$relative');
    try {
      if (!f.existsSync() || f.lengthSync() > Project.maxBytes) return null;
      return utf8.decode(f.readAsBytesSync(), allowMalformed: true);
    } on FileSystemException {
      return null;
    }
  }

  return Project(dir.path, files,
      exists: (p) => File('${dir.path}/$p').existsSync(), read: read);
}
