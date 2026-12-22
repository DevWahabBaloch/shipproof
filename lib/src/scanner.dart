import 'model.dart';
import 'project.dart';
import 'rules/backend.dart';
import 'rules/network.dart';
import 'rules/platform.dart';
import 'rules/release.dart';
import 'rules/secrets.dart';

const _rules = [checkSecrets, checkBackend, checkNetwork, checkAndroid, checkIos, checkRelease];

List<Finding> scan(Project project, {Set<String> ignore = const {}}) {
  final findings = [
    for (final rule in _rules) ...rule(project),
  ].where((f) => !ignore.contains(f.id)).toList();
  findings.sort((a, b) {
    final s = a.severity.index.compareTo(b.severity.index);
    return s != 0 ? s : a.location.compareTo(b.location);
  });
  return findings;
}
