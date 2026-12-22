import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shipproof/shipproof.dart';
import 'package:shipproof_app/app.dart';

Finding finding(Severity s, String title) => Finding(
    'T1', s, title, 'why $title', 'fix $title',
    file: 'android/app/build.gradle.kts', line: 37);

Future<void> open(WidgetTester t, Future<List<Finding>> Function(String) scanner,
    {bool motion = false}) async {
  // Reduced motion keeps pumpAndSettle usable: no looping scenes.
  t.platformDispatcher.accessibilityFeaturesTestValue =
      FakeAccessibilityFeatures(disableAnimations: !motion);
  addTearDown(t.platformDispatcher.clearAccessibilityFeaturesTestValue);
  t.view.physicalSize = const Size(1100, 720);
  t.view.devicePixelRatio = 1;
  addTearDown(t.view.reset);
  await t.pumpWidget(ShipproofApp(
    scanner: scanner,
    pickFolder: () async => '/tmp/my_app',
  ));
}

Future<void> choose(WidgetTester t) async {
  await t.tap(find.text('Choose project folder'));
  await t.pumpAndSettle();
}

void main() {
  testWidgets('blocking findings are stamped Hold and show their fix', (t) async {
    await open(t, (_) async => [finding(Severity.high, 'Debug key'), finding(Severity.low, 'Prints')]);
    await choose(t);
    expect(find.text('HOLD'), findsOneWidget);
    expect(find.text('my_app'), findsOneWidget);
    expect(find.text('fix Debug key'), findsOneWidget, reason: 'first finding is selected');
    await t.tap(find.text('Prints'));
    await t.pump();
    expect(find.text('fix Prints'), findsOneWidget);
  });

  testWidgets('severity filter narrows the list', (t) async {
    await open(t, (_) async => [finding(Severity.high, 'Debug key'), finding(Severity.low, 'Prints')]);
    await choose(t);
    await t.tap(find.byKey(const ValueKey('filter-low')));
    await t.pump();
    expect(find.text('Debug key'), findsNothing);
    expect(find.text('fix Prints'), findsOneWidget);
  });

  testWidgets('medium only asks for review; none found does not promise safety', (t) async {
    await open(t, (_) async => [finding(Severity.medium, 'Fallback')]);
    await choose(t);
    expect(find.text('REVIEW'), findsOneWidget);

    await open(t, (_) async => []);
    await t.tap(find.text('Scan again'));
    await t.pumpAndSettle();
    expect(find.text('NO KNOWN BLOCKERS'), findsOneWidget);
    expect(find.textContaining('cannot prove'), findsOneWidget);
  });

  testWidgets('a folder that is not an app explains what to pick', (t) async {
    await open(t, (_) async => throw ProjectException('No pubspec.yaml in "/tmp/my_app".'));
    await choose(t);
    expect(find.textContaining('No pubspec.yaml'), findsOneWidget);
    expect(find.text('Choose project folder'), findsOneWidget);
  });

  testWidgets('export asks for a Pro license', (t) async {
    await open(t, (_) async => []);
    await choose(t);
    await t.tap(find.text('Export report'));
    await t.pumpAndSettle();
    expect(find.text('License key'), findsOneWidget);
    await t.enterText(find.byType(TextField), 'abc');
    await t.tap(find.text('Unlock and export'));
    await t.pumpAndSettle();
    expect(find.text('Pro is not on sale in this build yet.'), findsOneWidget);
  });

  testWidgets('the inspection plays before the verdict and a click skips it', (t) async {
    await open(t, (_) async => [finding(Severity.high, 'Debug key')], motion: true);
    await t.tap(find.text('Choose project folder'));
    await t.pump();
    await t.pump(const Duration(milliseconds: 600));
    expect(find.text('Inspecting my_app'), findsOneWidget);
    expect(find.text('HOLD'), findsNothing);
    await t.tap(find.text('Skip'));
    await t.pump();
    await t.pump(const Duration(seconds: 3));
    expect(find.text('HOLD'), findsOneWidget);
    expect(find.text('Inspecting my_app'), findsNothing);
  });

  testWidgets('the inspection ends on its own', (t) async {
    await open(t, (_) async => [], motion: true);
    await t.tap(find.text('Choose project folder'));
    await t.pump();
    await t.pump(const Duration(seconds: 3));
    await t.pump(const Duration(seconds: 3));
    expect(find.text('NO KNOWN BLOCKERS'), findsOneWidget);
  });
}
