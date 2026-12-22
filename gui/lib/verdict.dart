import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:shipproof/shipproof.dart';

import 'theme.dart';

/// 0 to 1 within a slice of the reveal.
double slice(double t, double from, double to) => ((t - from) / (to - from)).clamp(0, 1).toDouble();

/// The moment in the reveal at which the stamp hits.
const impact = .28;

/// The verdict slams down like a customs stamp and throws ink.
class Stamp extends StatelessWidget {
  const Stamp(this.findings, this.reveal, {super.key});

  final List<Finding> findings;
  final Animation<double> reveal;

  @override
  Widget build(BuildContext context) {
    final p = Theme.of(context).extension<Palette>()!;
    final (label, color) = findings.any((f) => f.severity.index <= Severity.high.index)
        ? ('HOLD', p.hold)
        : findings.isNotEmpty
        ? ('REVIEW', p.caution)
        : ('NO KNOWN BLOCKERS', p.clear);
    final face = Container(
      padding: const EdgeInsets.all(4),
      decoration: BoxDecoration(
        border: Border.all(color: color, width: 4),
        borderRadius: BorderRadius.circular(10),
      ),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 8),
        decoration: BoxDecoration(
          border: Border.all(color: color),
          borderRadius: BorderRadius.circular(5),
        ),
        child: Text(
          label,
          style: TextStyle(
            color: color,
            fontSize: label.length > 8 ? 16 : 34,
            fontWeight: FontWeight.w900,
            letterSpacing: 4,
          ),
        ),
      ),
    );
    return AnimatedBuilder(
      animation: reveal,
      builder: (_, child) {
        final fall = Curves.easeInCubic.transform(slice(reveal.value, 0, impact));
        return CustomPaint(
          foregroundPainter: _Splash(slice(reveal.value, impact, .8), color),
          child: Opacity(
            opacity: slice(reveal.value, 0, .1),
            child: Transform.rotate(
              angle: -.45 + .39 * fall,
              child: Transform.scale(scale: 3 - 2 * fall, child: child),
            ),
          ),
        );
      },
      child: face,
    );
  }
}

class _Splash extends CustomPainter {
  _Splash(this.t, this.color);

  final double t;
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    if (t <= 0 || t >= 1) return;
    final centre = size.center(Offset.zero);
    final out = Curves.easeOutCubic.transform(t);
    canvas.drawCircle(
      centre,
      30 + 130 * out,
      Paint()
        ..style = PaintingStyle.stroke
        ..strokeWidth = 5 * (1 - t)
        ..color = color.withValues(alpha: .6 * (1 - t)),
    );
    final random = math.Random(3);
    for (var i = 0; i < 34; i++) {
      final angle = random.nextDouble() * 2 * math.pi;
      final reach = 50 + random.nextDouble() * 110;
      final at =
          centre +
          Offset(math.cos(angle) * reach * 1.4, math.sin(angle) * reach * .7) * out +
          Offset(0, 40 * t * t);
      canvas.drawCircle(at, (1.5 + random.nextDouble() * 3.5) * (1 - t), Paint()..color = color);
    }
  }

  @override
  bool shouldRepaint(_Splash old) => old.t != t || old.color != color;
}

/// A ring split by severity that draws itself while the total counts up.
class Dial extends StatelessWidget {
  const Dial(this.findings, this.reveal, {super.key});

  final List<Finding> findings;
  final Animation<double> reveal;

  @override
  Widget build(BuildContext context) {
    final p = Theme.of(context).extension<Palette>()!;
    final counts = countBySeverity(findings);
    final total = findings.length;
    return Semantics(
      label: '$total ${total == 1 ? 'issue' : 'issues'}',
      child: ExcludeSemantics(
        child: AnimatedBuilder(
          animation: reveal,
          builder: (_, _) {
            final t = Curves.easeOutCubic.transform(slice(reveal.value, .3, .9));
            return SizedBox.square(
              dimension: 76,
              child: CustomPaint(
                painter: _Ring(
                  [
                    for (final s in Severity.values)
                      (
                        (counts[s] ?? 0) / total,
                        s == Severity.high ? p.hold.withValues(alpha: .6) : p.severity(s),
                      ),
                  ],
                  t,
                  p.rule,
                ),
                child: Center(
                  child: Text(
                    '${(total * t).round()}',
                    style: const TextStyle(
                      fontSize: 24,
                      fontWeight: FontWeight.w800,
                      fontFeatures: [FontFeature.tabularFigures()],
                    ),
                  ),
                ),
              ),
            );
          },
        ),
      ),
    );
  }
}

class _Ring extends CustomPainter {
  _Ring(this.parts, this.t, this.track);

  final List<(double, Color)> parts;
  final double t;
  final Color track;

  @override
  void paint(Canvas canvas, Size size) {
    final rect = (Offset.zero & size).deflate(5);
    final pen = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = 9;
    canvas.drawArc(rect, 0, 2 * math.pi, false, pen..color = track);
    var start = -math.pi / 2;
    for (final (share, color) in parts) {
      final sweep = share * 2 * math.pi * t;
      if (sweep > .05) canvas.drawArc(rect, start, sweep - .04, false, pen..color = color);
      start += sweep;
    }
  }

  @override
  bool shouldRepaint(_Ring old) => old.t != t || old.track != track;
}
