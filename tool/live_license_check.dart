// Checks a key against Polar. With no arguments it sends a bogus key (expect invalid).
//
//   dart run tool/live_license_check.dart [--sandbox] <key> <organization-id>
import 'package:shipproof/src/license.dart';

Future<void> main(List<String> args) async {
  final sandbox = args.contains('--sandbox');
  final rest = args.where((a) => a != '--sandbox').toList();
  print(await checkLicense(
    rest.length == 2 ? rest[0] : 'not-a-real-key',
    organizationId: rest.length == 2 ? rest[1] : '00000000-0000-4000-8000-000000000000',
    baseUrl: sandbox ? 'https://sandbox-api.polar.sh' : 'https://api.polar.sh',
  ));
}
