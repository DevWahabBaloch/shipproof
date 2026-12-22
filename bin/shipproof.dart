import 'dart:io';

import 'package:shipproof/src/cli.dart';

Future<void> main(List<String> args) async {
  exitCode = await run(args);
}
