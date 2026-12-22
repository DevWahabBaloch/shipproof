import 'dart:math' as math;

import 'package:flutter/material.dart';

/// The harbour scenes: a container waiting on the crane, passing through the
/// X-ray gate, or sailing off. A bright day at the docks.
abstract final class Dock {
  static const sky = Color(0xFFA9DDFF);
  static const horizon = Color(0xFFF4FBFF);
  static const text = Color(0xFF0D2B45);
  static const quiet = Color(0xFF3F5F7A);
  static const orange = Color(0xFFFF7A1A);
  static const orangeDark = Color(0xFFD9590A);
  static const xray = Color(0xFF35D6FF);
  static const green = Color(0xFF12B886);
  static const coral = Color(0xFFC92A2A);
}

enum SceneKind { waiting, inspecting, sailing }

/// Keeps a looping clock running for the painter. Still when motion is reduced.
class Scene extends StatefulWidget {
  const Scene({super.key, required this.kind, this.progress, this.dragging = false, this.child});

  final SceneKind kind;

  /// Position of the container in the X-ray gate, 0 to 1.
  final Animation<double>? progress;
  final bool dragging;
  final Widget? child;

  @override
  State<Scene> createState() => _SceneState();
}

class _SceneState extends State<Scene> with SingleTickerProviderStateMixin {
  late final _clock = AnimationController(vsync: this, duration: const Duration(seconds: 8));

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    MediaQuery.disableAnimationsOf(context) ? _clock.stop() : _clock.repeat();
  }

  @override
  void dispose() {
    _clock.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => ClipRect(
    child: CustomPaint(
      painter: _ScenePainter(widget.kind, _clock, widget.progress, widget.dragging),
      child: SizedBox.expand(child: widget.child),
    ),
  );
}

class _ScenePainter extends CustomPainter {
  _ScenePainter(this.kind, this.clock, this.progress, this.dragging)
    : super(repaint: Listenable.merge([clock, progress]));

  final SceneKind kind;
  final Animation<double> clock;
  final Animation<double>? progress;
  final bool dragging;

  double get _phase => clock.value * 2 * math.pi;

  @override
  void paint(Canvas canvas, Size size) {
    canvas.drawRect(
      Offset.zero & size,
      Paint()
        ..shader = const LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Dock.sky, Dock.horizon],
        ).createShader(Offset.zero & size),
    );
    _day(canvas, size);
    switch (kind) {
      case SceneKind.waiting:
        _waiting(canvas, size);
        _sea(canvas, size);
      case SceneKind.inspecting:
        _sea(canvas, size);
        _inspecting(canvas, size);
      case SceneKind.sailing:
        _sailing(canvas, size);
        _sea(canvas, size);
    }
  }

  void _day(Canvas canvas, Size size) {
    final sun = Offset(size.width * .9, size.height * .16);
    canvas
      ..drawCircle(sun, 62 + math.sin(_phase * 2) * 4, Paint()..color = const Color(0x55FFE066))
      ..drawCircle(sun, 36, Paint()..color = const Color(0xFFFFE066));
    final cloud = Paint()..color = const Color(0xD9FFFFFF);
    for (final (start, level, scale) in [(.1, .12, 1.0), (.55, .24, .7), (.82, .6, .55)]) {
      final x = ((start + clock.value) % 1) * (size.width + 260) - 130;
      final y = size.height * level;
      for (final (dx, dy, r) in [(0.0, 0.0, 24.0), (34.0, -14.0, 32.0), (72.0, 0.0, 26.0)]) {
        canvas.drawCircle(Offset(x + dx * scale, y + dy * scale), r * scale, cloud);
      }
      canvas.drawRect(Rect.fromLTWH(x, y, 72 * scale, 24 * scale), cloud);
    }
  }

  void _sea(Canvas canvas, Size size) {
    const layers = [
      (.82, 9.0, 1.0, Color(0x8874D0F1)),
      (.87, 12.0, -1.0, Color(0xCC38B6E3)),
      (.92, 8.0, 2.0, Color(0xFF1C93CF)),
    ];
    for (final (level, height, speed, color) in layers) {
      final path = Path()..moveTo(0, size.height);
      for (var x = 0.0; x <= size.width + 8; x += 8) {
        path.lineTo(x, size.height * level + math.sin(x / 90 + _phase * speed) * height);
      }
      path
        ..lineTo(size.width, size.height)
        ..close();
      canvas.drawPath(path, Paint()..color = color);
    }
  }

  void _waiting(Canvas canvas, Size size) {
    final w = math.min(size.width * .34, 380.0);
    final centre = Offset(
      size.width * .73,
      size.height * .47 + math.sin(_phase * 2) * 7 - (dragging ? 26 : 0),
    );
    final box = Rect.fromCenter(center: Offset.zero, width: w, height: w * .52);
    canvas
      ..save()
      ..translate(centre.dx, centre.dy)
      ..rotate(math.sin(_phase) * .025);
    final hook = Offset(0, box.top - 52);
    final cable = Paint()
      ..color = Dock.quiet
      ..strokeWidth = 2;
    canvas
      ..drawLine(Offset(0, -size.height), hook, cable)
      ..drawLine(hook, box.topLeft + const Offset(10, 0), cable)
      ..drawLine(hook, box.topRight - const Offset(10, 0), cable)
      ..drawCircle(hook, 7, Paint()..color = Dock.orange);
    if (dragging) {
      canvas.drawRRect(
        RRect.fromRectAndRadius(box.inflate(16), const Radius.circular(12)),
        Paint()
          ..color = Dock.xray
          ..style = PaintingStyle.stroke
          ..strokeWidth = 3
          ..maskFilter = const MaskFilter.blur(BlurStyle.solid, 8),
      );
    }
    _container(canvas, box);
    canvas.restore();
  }

  void _inspecting(Canvas canvas, Size size) {
    final p = Curves.easeInOutSine.transform(progress?.value ?? 1);
    final w = math.min(size.width * .42, 460.0);
    final h = w * .52;
    final beam = size.width / 2;
    final y = size.height * .44;
    final box = Rect.fromCenter(
      center: Offset(beam + w * .62 * (2 * p - 1), y + math.sin(_phase * 6) * 2),
      width: w,
      height: h,
    );

    // What has not reached the beam is steel; what has passed it is X-rayed.
    canvas
      ..save()
      ..clipRect(Rect.fromLTRB(0, 0, beam, size.height));
    _container(canvas, box);
    canvas
      ..restore()
      ..save()
      ..clipRect(Rect.fromLTRB(beam, 0, size.width, size.height));
    _xray(canvas, box);
    canvas.restore();

    // Belt
    final beltY = y + h / 2 + 8;
    final belt = Paint()
      ..color = const Color(0xFF6D8AA8)
      ..strokeWidth = 4;
    canvas.drawLine(Offset(0, beltY), Offset(size.width, beltY), belt);
    for (var x = -40.0 + (clock.value * 640) % 40; x < size.width; x += 40) {
      canvas.drawCircle(Offset(x, beltY + 9), 5, belt);
    }

    // Gate and beam
    final top = y - h / 2 - 46;
    canvas.drawRect(
      Rect.fromLTRB(beam - 26, top, beam + 26, beltY),
      Paint()
        ..shader = const LinearGradient(
          colors: [Color(0x0054E1FF), Color(0x6654E1FF), Color(0x0054E1FF)],
        ).createShader(Rect.fromLTRB(beam - 26, top, beam + 26, beltY)),
    );
    canvas.drawLine(
      Offset(beam, top),
      Offset(beam, beltY),
      Paint()
        ..color = Dock.xray
        ..strokeWidth = 2.5,
    );
    final frame = Paint()..color = const Color(0xFF5D7894);
    canvas.drawRRect(
      RRect.fromRectAndRadius(
        Rect.fromCenter(center: Offset(beam, top), width: 120, height: 18),
        const Radius.circular(5),
      ),
      frame,
    );
    final lamp = Paint()..color = (clock.value * 16).floor().isEven ? Dock.orange : Dock.orangeDark;
    canvas.drawCircle(Offset(beam, top - 16), 6, lamp);
    // Sparks running down the beam
    for (var i = 0; i < 9; i++) {
      final t = (clock.value * 12 + i / 9) % 1;
      final dx = math.sin(i * 2.4 + _phase * 5) * 14;
      canvas.drawCircle(
        Offset(beam + dx, top + t * (beltY - top)),
        1.8,
        Paint()..color = Dock.xray.withValues(alpha: 1 - t),
      );
    }
  }

  void _container(Canvas canvas, Rect box) {
    final body = RRect.fromRectAndRadius(box, const Radius.circular(6));
    canvas.drawRRect(body, Paint()..color = Dock.orange);
    final rib = Paint()..color = Dock.orangeDark;
    for (var x = box.left + 20; x < box.right - 14; x += 22) {
      canvas.drawRect(Rect.fromLTWH(x, box.top + 12, 7, box.height - 24), rib);
    }
    canvas.drawRRect(
      body.deflate(3),
      Paint()
        ..color = Dock.orangeDark
        ..style = PaintingStyle.stroke
        ..strokeWidth = 6,
    );
    final plate = Rect.fromCenter(
      center: box.center,
      width: box.width * .55,
      height: box.height * .24,
    );
    canvas.drawRect(plate, Paint()..color = Colors.white);
    _text(canvas, 'shipproof', box.center, box.width * .085, Dock.text, weight: FontWeight.w900);
  }

  void _xray(Canvas canvas, Rect box) {
    final body = RRect.fromRectAndRadius(box, const Radius.circular(6));
    final line = Paint()
      ..color = Dock.xray.withValues(alpha: .8)
      ..style = PaintingStyle.stroke
      ..strokeWidth = 2;
    canvas.drawRRect(body, Paint()..color = const Color(0xFF0B3A5E));
    canvas.drawRRect(body, line);
    for (var x = box.left + 20; x < box.right - 14; x += 22) {
      canvas.drawLine(
        Offset(x, box.top),
        Offset(x, box.bottom),
        Paint()..color = Dock.xray.withValues(alpha: .14),
      );
    }
    const cargo = [
      Icons.key,
      Icons.cloud_outlined,
      Icons.lock_outline,
      Icons.phone_iphone,
      Icons.android,
    ];
    for (var i = 0; i < cargo.length; i++) {
      final at = Offset(
        box.left + box.width * (.13 + .185 * i),
        box.center.dy + math.sin(_phase * 5 + i * 1.7) * box.height * .16,
      );
      _text(
        canvas,
        String.fromCharCode(cargo[i].codePoint),
        at,
        box.width * .11,
        Dock.xray,
        family: 'MaterialIcons',
      );
    }
  }

  void _sailing(Canvas canvas, Size size) {
    final x = size.width * (.5 + .08 * math.sin(_phase));
    final y = size.height * .82 + math.sin(_phase * 3) * 4;
    canvas
      ..save()
      ..translate(x, y)
      ..rotate(math.sin(_phase * 3) * .015);
    final hull = Path()
      ..moveTo(-170, -34)
      ..lineTo(190, -34)
      ..lineTo(150, 34)
      ..lineTo(-145, 34)
      ..close();
    const colours = [Dock.orange, Color(0xFF2F6BD8), Dock.green, Color(0xFFD9A62B)];
    for (var row = 0; row < 2; row++) {
      for (var i = 0; i < 4 - row; i++) {
        final r = Rect.fromLTWH(-100.0 + i * 58 + row * 29, -64.0 - row * 30, 54, 28);
        canvas.drawRect(r, Paint()..color = colours[(i + row) % colours.length]);
        for (var rib = r.left + 8; rib < r.right - 4; rib += 9) {
          canvas.drawLine(
            Offset(rib, r.top + 4),
            Offset(rib, r.bottom - 4),
            Paint()..color = const Color(0x44000000),
          );
        }
      }
    }
    canvas
      ..drawRect(const Rect.fromLTWH(-158, -92, 38, 58), Paint()..color = Colors.white)
      ..drawRect(const Rect.fromLTWH(-150, -82, 22, 9), Paint()..color = Dock.text)
      ..drawPath(hull, Paint()..color = const Color(0xFF5D7894));
    canvas.restore();
  }

  void _text(
    Canvas canvas,
    String text,
    Offset centre,
    double size,
    Color color, {
    String? family,
    FontWeight? weight,
  }) {
    final painter = TextPainter(
      text: TextSpan(
        text: text,
        style: TextStyle(
          fontFamily: family ?? '.AppleSystemUIFont',
          fontSize: size,
          color: color,
          fontWeight: weight,
        ),
      ),
      textDirection: TextDirection.ltr,
    )..layout();
    painter.paint(canvas, centre - Offset(painter.width / 2, painter.height / 2));
    painter.dispose();
  }

  @override
  bool shouldRepaint(_ScenePainter old) => old.kind != kind || old.dragging != dragging;
}
