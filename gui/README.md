# shipproof for macOS

Desktop window for the scanner. Choose or drop a Flutter project folder.

    FLUTTER_XCODE_ARCHS=arm64 flutter build macos --release
    open build/macos/Build/Products/Release/shipproof.app

`Export report` needs a Pro license. `FLUTTER_XCODE_ARCHS` works around a
build failure with Flutter 3.41 and Xcode 27; drop it on other versions or Intel Macs.
