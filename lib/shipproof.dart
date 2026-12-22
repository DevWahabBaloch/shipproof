/// Public library for tools built on the scanner, such as the desktop app.
library;

export 'src/license.dart';
export 'src/model.dart';
export 'src/project.dart' show Project, ProjectException;
export 'src/report.dart' show countBySeverity, htmlReport;
export 'src/scanner.dart' show scan;
