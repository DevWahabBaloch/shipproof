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
    paper: Color(0xFFEDF0F5), sheet: Color(0xFFFFFFFF), ink: Color(0xFF14233B),
    quiet: Color(0xFF52607A), rule: Color(0xFFD3D9E3), hold: Color(0xFFB4291F),
    caution: Color(0xFF8A5300), clear: Color(0xFF17683F), action: Color(0xFF1F4FB8),
    onAction: Color(0xFFFFFFFF),
  );

  static const dark = Palette(
    paper: Color(0xFF101A2C), sheet: Color(0xFF18253D), ink: Color(0xFFEAF0FA),
    quiet: Color(0xFFA3B1C9), rule: Color(0xFF2D3D5C), hold: Color(0xFFFF8A7D),
    caution: Color(0xFFF2B45A), clear: Color(0xFF6FD3A0), action: Color(0xFF8FB4FF),
    onAction: Color(0xFF0B1426),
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
    colorScheme: ColorScheme.fromSeed(seedColor: p.action, brightness: brightness)
        .copyWith(primary: p.action, onPrimary: p.onAction, surface: p.sheet, onSurface: p.ink),
    textTheme: base.textTheme.apply(bodyColor: p.ink, displayColor: p.ink),
    dividerColor: p.rule,
    filledButtonTheme: FilledButtonThemeData(
        style: FilledButton.styleFrom(shape: shape, minimumSize: const Size(44, 44))),
    outlinedButtonTheme: OutlinedButtonThemeData(
        style: OutlinedButton.styleFrom(
            shape: shape, minimumSize: const Size(44, 44), side: BorderSide(color: p.rule))),
    extensions: [p],
  );
}
