# shipproof

Pre-launch checks for Flutter apps. It catches the things that work in debug and
break, leak or get rejected in release, which is exactly what a quick review of
AI-written code tends to miss.

```
dart pub global activate --source git https://github.com/DevWahabBaloch/shipproof.git
shipproof path/to/your_app
```

Your code never leaves your machine and nothing is executed. The scan makes no
network requests. You can also [try it in your browser](https://devwahabbaloch.github.io/shipproof/#try).

## What it checks

| Area | Examples |
|---|---|
| Secrets | OpenAI, Anthropic, Stripe, AWS, GitHub and Supabase service keys in code or bundled assets; bundled `.env`; unignored keystores |
| Backend | Open Firestore, Storage and Realtime Database rules; Supabase tables without Row Level Security |
| Network | Disabled TLS verification, `http://` URLs, cleartext traffic, disabled iOS ATS |
| Android | Debug-signed release (or a fallback to it), `com.example` id, missing INTERNET permission, `targetSdk` below 36 |
| iOS | Plugins used without their usage-description strings |
| Store policy | Sign-up without account deletion |

## Options

```
shipproof . --fail-on high          # CI gate
shipproof . --json                  # machine readable
shipproof . --ignore QA001,SEC005   # skip rules
shipproof . --html report.html      # report to share
```

Exit codes: `0` passed, `1` findings at the `--fail-on` level, `2` setup error.

## GitHub Actions

```yaml
- uses: actions/checkout@v4
- uses: DevWahabBaloch/shipproof@main
  with:
    fail-on: high
```

## Built with

| Part | Tech |
|---|---|
| Scanner and CLI | Dart, with no runtime dependencies |
| Desktop app (`gui/`) | Flutter for macOS, `file_selector`, `desktop_drop` |
| Browser scan | The same scanner compiled with `dart compile js`; files stay in your browser |
| Website (`site/`) | Plain HTML, CSS, JavaScript and Canvas, hosted on GitHub Pages |
| CI | A composite GitHub Action (`action.yml`) |
| Tests | `package:test`, and `flutter_test` for the app |

To work on it:

```
dart pub get && dart test
cd gui && flutter test
```

## Limits

Static, pattern-based checks. A clean result does not mean the app is secure or
that a store will approve it. It does not check authorization logic, server code,
build output, or multi-package repositories beyond the app you point it at.
Backend rules are only checked if they are in the repository.
