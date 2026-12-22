// Regenerates site/sample-report.html from the demo app.
import 'dart:io';

import 'package:shipproof/src/project.dart';
import 'package:shipproof/src/report.dart';
import 'package:shipproof/src/scanner.dart';

void main() => File('site/sample-report.html').writeAsStringSync(htmlReport(
    scan(Project.load('demo/leaky_app')),
    appName: 'leaky_app (demo)',
    date: DateTime.now()));
