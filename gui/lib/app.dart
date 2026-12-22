import 'dart:io';
import 'dart:isolate';

import 'package:desktop_drop/desktop_drop.dart';
import 'package:file_selector/file_selector.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:shipproof/shipproof.dart';

import 'theme.dart';
import 'widgets.dart';

typedef Scanner = Future<List<Finding>> Function(String path);

Future<List<Finding>> scanFolder(String path) => Isolate.run(() {
      final project = Project.load(path);
      if (!project.isFlutter) {
        throw ProjectException('This folder has a pubspec.yaml but is not a Flutter app.');
      }
      return scan(project);
    });

Future<String?> _pickFolder() => getDirectoryPath(confirmButtonText: 'Scan');

Future<String?> _savePath(String name) async =>
    (await getSaveLocation(suggestedName: name))?.path;

class ShipproofApp extends StatelessWidget {
  const ShipproofApp({
    super.key,
    this.scanner = scanFolder,
    this.pickFolder = _pickFolder,
    this.savePath = _savePath,
  });

  final Scanner scanner;
  final Future<String?> Function() pickFolder;
  final Future<String?> Function(String name) savePath;

  @override
  Widget build(BuildContext context) => MaterialApp(
        title: 'shipproof',
        debugShowCheckedModeBanner: false,
        theme: themeFor(Palette.light, Brightness.light),
        darkTheme: themeFor(Palette.dark, Brightness.dark),
        home: HomeScreen(app: this),
      );
}

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key, required this.app});

  final ShipproofApp app;

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  String? _path, _error;
  List<Finding>? _findings;
  Severity? _filter;
  Finding? _selected;
  bool _scanning = false, _dragging = false;

  String get _name => _path!.split('/').lastWhere((s) => s.isNotEmpty);

  List<Finding> get _visible => [
        for (final f in _findings ?? const <Finding>[])
          if (_filter == null || f.severity == _filter) f
      ];

  Future<void> _choose() async {
    final path = await widget.app.pickFolder();
    if (path != null) await _scan(path);
  }

  Future<void> _scan(String path) async {
    if (_scanning) return;
    setState(() {
      _scanning = true;
      _error = null;
    });
    try {
      final found = await widget.app.scanner(path);
      if (!mounted) return;
      setState(() {
        _path = path;
        _findings = found;
        _filter = null;
        _selected = found.firstOrNull;
      });
    } on ProjectException catch (e) {
      _fail('${e.message}\nChoose the folder that contains the app\'s pubspec.yaml.');
    } catch (e) {
      _fail('The scan failed: $e');
    } finally {
      if (mounted) setState(() => _scanning = false);
    }
  }

  void _fail(String message) {
    if (!mounted) return;
    setState(() {
      _error = message;
      _findings = null;
      _path = null;
    });
  }

  void _toggle(Severity s) => setState(() {
        _filter = _filter == s ? null : s;
        _selected = _visible.firstOrNull;
      });

  void _say(String message) => ScaffoldMessenger.of(context)
      .showSnackBar(SnackBar(content: Text(message)));

  Future<void> _export() async {
    final key = await showDialog<String>(context: context, builder: (_) => const LicenseDialog());
    if (key == null) return;
    final status = await checkLicense(key.trim());
    if (!mounted) return;
    if (status != LicenseStatus.valid) {
      return _say(switch (status) {
        LicenseStatus.notOnSale => 'Pro is not on sale in this build yet.',
        LicenseStatus.unreachable => 'Could not reach the license server. Check your connection and retry.',
        _ => 'That license key is not valid or has expired.',
      });
    }
    final target = await widget.app.savePath('$_name-report.html');
    if (target == null) return;
    try {
      await File(target).writeAsString(
          htmlReport(_findings!, appName: _name, date: DateTime.now()));
      if (mounted) _say('Report exported to $target');
    } on FileSystemException catch (e) {
      if (mounted) _say('Could not write the report: ${e.message}');
    }
  }

  Future<void> _copy(String text) async {
    await Clipboard.setData(ClipboardData(text: text));
    if (mounted) _say('Copied');
  }

  @override
  Widget build(BuildContext context) {
    final p = Theme.of(context).extension<Palette>()!;
    final findings = _findings;
    return Scaffold(
      body: DropTarget(
        onDragEntered: (_) => setState(() => _dragging = true),
        onDragExited: (_) => setState(() => _dragging = false),
        onDragDone: (d) {
          setState(() => _dragging = false);
          if (d.files.isNotEmpty) _scan(d.files.first.path);
        },
        child: Container(
          foregroundDecoration: _dragging
              ? BoxDecoration(border: Border.all(color: p.action, width: 3))
              : null,
          child: findings == null
              ? EmptyState(error: _error, scanning: _scanning, onChoose: _choose)
              : Column(children: [
                  if (_scanning) const LinearProgressIndicator(minHeight: 2),
                  Header(
                    name: _name,
                    path: _path!,
                    findings: findings,
                    onRescan: () => _scan(_path!),
                    onChoose: _choose,
                    onExport: _export,
                  ),
                  Expanded(
                    child: findings.isEmpty
                        ? const NothingFound()
                        : Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                            SizedBox(
                              width: 380,
                              child: FindingList(
                                all: findings,
                                visible: _visible,
                                filter: _filter,
                                selected: _selected,
                                onFilter: _toggle,
                                onSelect: (f) => setState(() => _selected = f),
                              ),
                            ),
                            const VerticalDivider(width: 1),
                            Expanded(
                              child: _selected == null
                                  ? const SizedBox()
                                  : Detail(finding: _selected!, onCopy: _copy),
                            ),
                          ]),
                  ),
                ]),
        ),
      ),
    );
  }
}
