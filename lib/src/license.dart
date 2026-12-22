import 'dart:convert';
import 'dart:io';

/// Paste your Polar organization id here before publishing. Empty means
/// Pro is not on sale. It is a public identifier, not a secret.
const polarOrganizationId = '';

enum LicenseStatus { valid, invalid, notOnSale, unreachable }

/// Validates a key with Polar's public endpoint (no secret needed on the client).
Future<LicenseStatus> checkLicense(
  String key, {
  String organizationId = polarOrganizationId,
  String baseUrl = 'https://api.polar.sh',
  Duration timeout = const Duration(seconds: 10),
}) async {
  if (organizationId.isEmpty) return LicenseStatus.notOnSale;
  final client = HttpClient()..connectionTimeout = timeout;
  try {
    Future<LicenseStatus> call() async {
      final req = await client.postUrl(Uri.parse('$baseUrl/v1/customer-portal/license-keys/validate'));
      req.headers.contentType = ContentType.json;
      req.add(utf8.encode(jsonEncode({'key': key, 'organization_id': organizationId})));
      final res = await req.close();
      final body = await utf8.decodeStream(res);
      if (res.statusCode == 404 || res.statusCode == 422) return LicenseStatus.invalid;
      if (res.statusCode != 200) return LicenseStatus.unreachable;
      final data = jsonDecode(body) as Map<String, dynamic>;
      final expires = DateTime.tryParse('${data['expires_at']}');
      final ok = data['status'] == 'granted' &&
          data['organization_id'] == organizationId &&
          (expires == null || expires.isAfter(DateTime.now()));
      return ok ? LicenseStatus.valid : LicenseStatus.invalid;
    }

    return await call().timeout(timeout);
  } catch (_) {
    return LicenseStatus.unreachable;
  } finally {
    client.close(force: true);
  }
}
