#!/usr/bin/env bash
# A disposable key for preview builds only. No signing material goes in an artifact.
set -euo pipefail
cd "$(dirname "$0")/../.."
root=$PWD
sdk="${ANDROID_SDK_ROOT:-${ANDROID_HOME:?Set ANDROID_HOME}}"
jar="$sdk/platforms/android-36/android.jar"
tools="$sdk/build-tools/36.0.0"
dir="$(mktemp -d)"
trap 'rm -rf -- "$dir"' EXIT
mkdir -p build
apk="$root/build/Wondertrail-Android.apk"
cd "$dir"
mkdir -p assets res/drawable-nodpi classes
cp "$root/dist/Wondertrail.html" assets/index.html
cp "$root/app/fox-512.png" res/drawable-nodpi/fox.png
"$tools/aapt2" compile --dir res -o res.zip
"$tools/aapt2" link -I "$jar" --manifest "$root/mobile/android/AndroidManifest.xml" -A assets -o base.apk res.zip
javac -encoding UTF-8 --release 8 -classpath "$jar" -d classes "$root/mobile/android/WonderActivity.java"
jar cf compiled.jar -C classes .
"$tools/d8" --lib "$jar" --min-api 26 --output . compiled.jar
zip -q base.apk classes.dex
"$tools/zipalign" -f -p 4 base.apk aligned.apk
export WT_PASS="$(openssl rand -hex 24)"
keytool -genkeypair -keystore preview.p12 -storetype PKCS12 -storepass:env WT_PASS -alias preview -keyalg RSA -keysize 3072 -validity 3650 -dname "CN=Wondertrail 4.2 Preview, O=Wondertrail"
"$tools/apksigner" sign --ks preview.p12 --ks-key-alias preview --ks-pass env:WT_PASS --v4-signing-enabled false --out "$apk" aligned.apk
"$tools/apksigner" verify --verbose --print-certs "$apk"
"$tools/zipalign" -c 4 "$apk"
"$tools/aapt" dump badging "$apk" | grep -E '^(package:|sdkVersion|targetSdkVersion|uses-permission:|launchable-activity:)'
test "$("$tools/aapt" dump permissions "$apk" | grep 'uses-permission:')" = "uses-permission: name='android.permission.RECORD_AUDIO'"
unzip -p "$apk" assets/index.html | cmp - "$root/dist/Wondertrail.html"
sha256sum "$apk"
