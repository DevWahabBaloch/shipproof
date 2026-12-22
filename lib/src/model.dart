enum Severity { critical, high, medium, low }

class Finding {
  Finding(this.id, this.severity, this.title, this.why, this.fix,
      {this.file, this.line});

  final String id;
  final Severity severity;
  final String title;

  /// What happens to the user of the app if this ships.
  final String why;

  /// Instruction specific enough to hand to a developer or a coding agent.
  final String fix;
  final String? file;
  final int? line;

  String get location =>
      file == null ? '' : (line == null ? file! : '$file:$line');

  Map<String, Object?> toJson() => {
        'id': id,
        'severity': severity.name,
        'title': title,
        'why': why,
        'fix': fix,
        'file': file,
        'line': line,
      };
}
