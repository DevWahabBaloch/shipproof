import 'package:flutter/material.dart';
import 'package:shipproof/shipproof.dart';

/// Shipping-inspection palette: hull navy, manifest paper, signal colours.
class Palette extends ThemeExtension<Palette> {
  const Palette({
    required this.paper,
    required this.sheet,
    required this.ink,
    required this.quiet,
    required this.rule,
    required this.hold,
    required this.caution,
    required this.clear,
    required this.action,
    required this.onAction,
  });

  final Color paper, sheet, ink, quiet, rule, hold, caution, clear, action, onAction;

  static const light = Palette(
    paper: Color(0xFFF4FBFF),
    sheet: Color(0xFFFFFFFF),
    ink: Color(0xFF0D2B45),
    quiet: Color(0xFF4A6882),
    rule: Color(0xFFCFE4F2),
    hold: Color(0xFFC92A2A),
    caution: Color(0xFF9A5B00),
    clear: Color(0xFF087F5B),
    action: Color(0xFF0A6FC2),
    onAction: Color(0xFFFFFFFF),
  );

  Color severity(Severity s) => switch (s) {
    Severity.critical || Severity.high => hold,
    Severity.medium => caution,
    Severity.low => quiet,
  };

  @override
  Palette copyWith() => this;

  @override
  Palette lerp(Palette? other, double t) => t < .5 || other == null ? this : other;
}

/// Shape as well as colour, so severity never depends on colour alone.
IconData severityIcon(Severity s) => switch (s) {
  Severity.critical => Icons.dangerous_outlined,
  Severity.high => Icons.warning_amber_rounded,
  Severity.medium => Icons.error_outline,
  Severity.low => Icons.info_outline,
};

String severityName(Severity s) => '${s.name[0].toUpperCase()}${s.name.substring(1)}';

ThemeData themeFor(Palette p, Brightness brightness) {
  final base = ThemeData(brightness: brightness);
  const shape = RoundedRectangleBorder(borderRadius: BorderRadius.all(Radius.circular(6)));
  return base.copyWith(
    scaffoldBackgroundColor: p.paper,
    colorScheme: ColorScheme.fromSeed(
      seedColor: p.action,
      brightness: brightness,
    ).copyWith(primary: p.action, onPrimary: p.onAction, surface: p.sheet, onSurface: p.ink),
    textTheme: base.textTheme.apply(bodyColor: p.ink, displayColor: p.ink),
    dividerColor: p.rule,
    filledButtonTheme: FilledButtonThemeData(
      style: FilledButton.styleFrom(shape: shape, minimumSize: const Size(44, 44)),
    ),
    outlinedButtonTheme: OutlinedButtonThemeData(
      style: OutlinedButton.styleFrom(
        shape: shape,
        minimumSize: const Size(44, 44),
        side: BorderSide(color: p.rule),
      ),
    ),
    extensions: [p],
  );
}
