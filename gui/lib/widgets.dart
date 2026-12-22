import 'package:flutter/material.dart';
import 'package:shipproof/shipproof.dart';

import 'scene.dart';
import 'theme.dart';
import 'verdict.dart';

const _mono = TextStyle(fontFamily: 'Menlo', fontSize: 12.5, height: 1.5);

Palette _palette(BuildContext c) => Theme.of(c).extension<Palette>()!;

class Header extends StatelessWidget {
  const Header({
    super.key,
    required this.name,
    required this.path,
    required this.findings,
    required this.reveal,
    required this.onRescan,
    required this.onChoose,
    required this.onExport,
  });

  final String name, path;
  final List<Finding> findings;
  final Animation<double> reveal;
  final VoidCallback onRescan, onChoose, onExport;

  @override
  Widget build(BuildContext context) {
    final p = _palette(context);
    return Container(
      color: p.sheet,
      padding: const EdgeInsets.fromLTRB(24, 20, 24, 20),
      child: Row(
        children: [
          Stamp(findings, reveal),
          const SizedBox(width: 32),
          if (findings.isNotEmpty) ...[Dial(findings, reveal), const SizedBox(width: 20)],
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(name, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w700)),
                const SizedBox(height: 2),
                Text(
                  path,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: _mono.copyWith(color: p.quiet),
                ),
              ],
            ),
          ),
          const SizedBox(width: 12),
          IconButton(
            onPressed: onChoose,
            tooltip: 'Choose another folder',
            icon: const Icon(Icons.folder_open_outlined),
          ),
          const SizedBox(width: 4),
          OutlinedButton(onPressed: onExport, child: const Text('Export report')),
          const SizedBox(width: 8),
          FilledButton(onPressed: onRescan, child: const Text('Scan again')),
        ],
      ),
    );
  }
}

class NothingFound extends StatelessWidget {
  const NothingFound({super.key});

  @override
  Widget build(BuildContext context) => const Scene(
    kind: SceneKind.sailing,
    child: Padding(
      padding: EdgeInsets.all(48),
      child: Text(
        'None of the checks matched.\nStatic checks cannot prove an app is secure.',
        textAlign: TextAlign.center,
        style: TextStyle(color: Dock.text, fontSize: 17, height: 1.6),
      ),
    ),
  );
}

class FindingList extends StatelessWidget {
  const FindingList({
    super.key,
    required this.all,
    required this.visible,
    required this.filter,
    required this.selected,
    required this.onFilter,
    required this.onSelect,
    required this.reveal,
  });

  final Animation<double> reveal;
  final List<Finding> all, visible;
  final Severity? filter;
  final Finding? selected;
  final ValueChanged<Severity> onFilter;
  final ValueChanged<Finding> onSelect;

  @override
  Widget build(BuildContext context) {
    final p = _palette(context);
    final counts = countBySeverity(all);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Padding(
          padding: const EdgeInsets.all(12),
          child: Wrap(
            spacing: 8,
            runSpacing: 8,
            children: [
              for (final s in Severity.values)
                if ((counts[s] ?? 0) > 0)
                  FilterChip(
                    key: ValueKey('filter-${s.name}'),
                    selected: filter == s,
                    showCheckmark: true,
                    avatar: filter == s
                        ? null
                        : Icon(severityIcon(s), size: 16, color: p.severity(s)),
                    label: Text('${severityName(s)} ${counts[s]}'),
                    onSelected: (_) => onFilter(s),
                  ),
            ],
          ),
        ),
        const Divider(height: 1),
        Expanded(
          child: ListView.separated(
            itemCount: visible.length,
            separatorBuilder: (_, _) => const Divider(height: 1),
            itemBuilder: (_, i) {
              final f = visible[i];
              final from = impact + .06 * i.clamp(0, 7);
              final tile = ListTile(
                selected: identical(f, selected),
                selectedTileColor: p.action.withValues(alpha: .12),
                selectedColor: p.ink,
                leading: Icon(
                  severityIcon(f.severity),
                  color: p.severity(f.severity),
                  semanticLabel: severityName(f.severity),
                ),
                title: Text(f.title, style: const TextStyle(fontSize: 14, height: 1.35)),
                subtitle: f.file == null
                    ? null
                    : Text(
                        f.location,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: _mono.copyWith(color: p.quiet, fontSize: 11.5),
                      ),
                onTap: () => onSelect(f),
              );
              return AnimatedBuilder(
                animation: reveal,
                builder: (_, child) {
                  final t = Curves.easeOutBack.transform(slice(reveal.value, from, from + .28));
                  return Opacity(
                    opacity: t.clamp(0, 1),
                    child: Transform.translate(offset: Offset(-60 * (1 - t), 0), child: child),
                  );
                },
                child: Material(type: MaterialType.transparency, child: tile),
              );
            },
          ),
        ),
      ],
    );
  }
}

class Detail extends StatelessWidget {
  const Detail({super.key, required this.finding, required this.onCopy});

  final Finding finding;
  final ValueChanged<String> onCopy;

  @override
  Widget build(BuildContext context) {
    final p = _palette(context);
    final f = finding;
    const heading = TextStyle(fontSize: 13, fontWeight: FontWeight.w700);
    const body = TextStyle(fontSize: 15, height: 1.55);
    return SingleChildScrollView(
      padding: const EdgeInsets.all(32),
      child: Align(
        alignment: Alignment.topLeft,
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 640),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Icon(severityIcon(f.severity), size: 18, color: p.severity(f.severity)),
                  const SizedBox(width: 6),
                  Text(
                    '${severityName(f.severity)}, rule ${f.id}',
                    style: TextStyle(color: p.severity(f.severity), fontWeight: FontWeight.w600),
                  ),
                ],
              ),
              const SizedBox(height: 8),
              Text(
                f.title,
                style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w700, height: 1.25),
              ),
              if (f.file != null) ...[
                const SizedBox(height: 12),
                SelectableText(f.location, style: _mono.copyWith(color: p.quiet)),
              ],
              const SizedBox(height: 24),
              const Text('What happens if it ships', style: heading),
              const SizedBox(height: 6),
              Text(f.why, style: body),
              const SizedBox(height: 24),
              const Text('How to fix it', style: heading),
              const SizedBox(height: 6),
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: p.sheet,
                  border: Border.all(color: p.rule),
                  borderRadius: BorderRadius.circular(6),
                ),
                child: Text(f.fix, style: body),
              ),
              const SizedBox(height: 12),
              OutlinedButton.icon(
                onPressed: () => onCopy(
                  'Fix this in my Flutter app: ${f.title}.${f.file == null ? '' : ' Location: ${f.location}.'} ${f.fix}',
                ),
                icon: const Icon(Icons.copy_outlined, size: 18),
                label: const Text('Copy prompt for your coding agent'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class LicenseDialog extends StatefulWidget {
  const LicenseDialog({super.key});

  @override
  State<LicenseDialog> createState() => _LicenseDialogState();
}

class _LicenseDialogState extends State<LicenseDialog> {
  final _key = TextEditingController();

  @override
  void dispose() {
    _key.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => AlertDialog(
    title: const Text('Export needs Pro'),
    content: TextField(
      controller: _key,
      autofocus: true,
      decoration: const InputDecoration(labelText: 'License key'),
      onSubmitted: (v) => Navigator.pop(context, v),
    ),
    actions: [
      TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
      FilledButton(
        onPressed: () => Navigator.pop(context, _key.text),
        child: const Text('Unlock and export'),
      ),
    ],
  );
}
