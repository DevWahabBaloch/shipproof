import 'package:flutter/material.dart';

import 'scene.dart';

/// Start screen: the container waits on the crane.
class EmptyState extends StatelessWidget {
  const EmptyState({
    super.key,
    required this.error,
    required this.dragging,
    required this.onChoose,
  });

  final String? error;
  final bool dragging;
  final VoidCallback onChoose;

  @override
  Widget build(BuildContext context) => Scene(
    kind: SceneKind.waiting,
    dragging: dragging,
    child: Align(
      alignment: const Alignment(-1, -.25),
      child: SingleChildScrollView(
        padding: const EdgeInsets.all(48),
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 420),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text(
                'Inspect your app before it ships',
                style: TextStyle(
                  color: Dock.text,
                  fontSize: 42,
                  fontWeight: FontWeight.w900,
                  height: 1.08,
                  letterSpacing: -1,
                ),
              ),
              const SizedBox(height: 16),
              Text(
                dragging
                    ? 'Let go to start the inspection.'
                    : 'Drop a Flutter project folder here, or choose one. It is read on this Mac; nothing is run or uploaded.',
                style: const TextStyle(color: Dock.quiet, fontSize: 16, height: 1.5),
              ),
              if (error != null) ...[
                const SizedBox(height: 16),
                Semantics(
                  liveRegion: true,
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Icon(Icons.error_outline, color: Dock.coral, size: 20),
                      const SizedBox(width: 8),
                      Expanded(
                        child: Text(error!, style: const TextStyle(color: Dock.coral, height: 1.4)),
                      ),
                    ],
                  ),
                ),
              ],
              const SizedBox(height: 28),
              FilledButton.icon(
                style: FilledButton.styleFrom(
                  backgroundColor: Dock.orange,
                  foregroundColor: Dock.text,
                  padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 20),
                ),
                onPressed: onChoose,
                icon: const Icon(Icons.folder_open_outlined),
                label: const Text(
                  'Choose project folder',
                  style: TextStyle(fontWeight: FontWeight.w700),
                ),
              ),
            ],
          ),
        ),
      ),
    ),
  );
}

/// The container passes through the X-ray gate while the folder is read.
class Inspection extends StatefulWidget {
  const Inspection({super.key, required this.name, required this.onShown});

  static const length = Duration(milliseconds: 2600);

  final String name;

  /// The sequence has played, or was skipped.
  final VoidCallback onShown;

  @override
  State<Inspection> createState() => _InspectionState();
}

class _InspectionState extends State<Inspection> with SingleTickerProviderStateMixin {
  late final _pass = AnimationController(vsync: this, duration: Inspection.length);
  static const _checks = ['Secrets', 'Backend rules', 'Network', 'Android', 'iOS', 'Release'];

  @override
  void initState() {
    super.initState();
    _pass.forward().then((_) => widget.onShown());
  }

  @override
  void dispose() {
    _pass.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Scene(
    kind: SceneKind.inspecting,
    progress: _pass,
    child: Stack(
      children: [
        Positioned(
          top: 40,
          left: 0,
          right: 0,
          child: Text(
            'Inspecting ${widget.name}',
            textAlign: TextAlign.center,
            style: const TextStyle(color: Dock.text, fontSize: 28, fontWeight: FontWeight.w800),
          ),
        ),
        Positioned(
          left: 24,
          right: 24,
          bottom: 132,
          child: AnimatedBuilder(
            animation: _pass,
            builder: (_, _) => Wrap(
              alignment: WrapAlignment.center,
              spacing: 10,
              runSpacing: 10,
              children: [
                for (var i = 0; i < _checks.length; i++)
                  _Check(_checks[i], lit: _pass.value > (i + 1) / (_checks.length + 1)),
              ],
            ),
          ),
        ),
        Positioned(
          right: 20,
          top: 20,
          child: TextButton(
            style: TextButton.styleFrom(
              foregroundColor: Dock.quiet,
              minimumSize: const Size(64, 44),
            ),
            onPressed: widget.onShown,
            child: const Text('Skip'),
          ),
        ),
      ],
    ),
  );
}

class _Check extends StatelessWidget {
  const _Check(this.label, {required this.lit});

  final String label;
  final bool lit;

  @override
  Widget build(BuildContext context) => AnimatedScale(
    scale: lit ? 1.06 : 1,
    duration: const Duration(milliseconds: 180),
    curve: Curves.easeOutBack,
    child: AnimatedContainer(
      duration: const Duration(milliseconds: 180),
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
      decoration: BoxDecoration(
        color: lit ? const Color(0xFFD3F9EC) : Colors.white,
        border: Border.all(color: lit ? Dock.green : const Color(0xFFB4D9EE)),
        borderRadius: BorderRadius.circular(20),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(
            lit ? Icons.check : Icons.circle_outlined,
            size: 14,
            color: lit ? Dock.green : Dock.quiet,
          ),
          const SizedBox(width: 6),
          Text(label, style: TextStyle(color: lit ? Dock.text : Dock.quiet, fontSize: 13)),
        ],
      ),
    ),
  );
}
