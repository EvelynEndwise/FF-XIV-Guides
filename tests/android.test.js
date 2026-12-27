const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const projectRoot = path.join(__dirname, "..");

function readProjectFile(...parts) {
  return fs.readFileSync(path.join(projectRoot, ...parts), "utf8");
}

test("the Android build packages the complete current web app", () => {
  const gradle = readProjectFile("android", "app", "build.gradle");
  const html = readProjectFile("index.html");
  assert.match(gradle, /tasks\.register\("syncWebAssets", Sync\)/);
  assert.match(gradle, /include "index\.html"/);
  assert.match(gradle, /include "styles\.css"/);
  assert.match(gradle, /include "\*\.js"/);
  assert.match(gradle, /into\(webAssetsDir\)/);
  assert.match(gradle, /assets\.srcDir\(webAssetsDir\)/);
  assert.match(gradle, /dependsOn\(tasks\.named\("syncWebAssets"\)\)/);
  assert.doesNotMatch(gradle, /dependencies\s*\{/);

  const assets = [...html.matchAll(/(?:src|href)="([^"]+)"/g)]
    .map((match) => match[1])
    .filter((asset) => !asset.startsWith("#") && !/^https?:/.test(asset));
  assert.ok(assets.includes("styles.css"));
  assert.ok(assets.includes("app.js"));
  for (const asset of assets) {
    assert.ok(fs.existsSync(path.join(projectRoot, asset)), `Missing web asset: ${asset}`);
  }
});

test("the Android app is offline and delegates external links to the browser", () => {
  const manifest = readProjectFile("android", "app", "src", "main", "AndroidManifest.xml");
  const activity = readProjectFile("android", "app", "src", "main", "java", "app", "ffxiv", "dutyreference", "MainActivity.java");
  assert.doesNotMatch(manifest, /android\.permission\.INTERNET/);
  assert.match(manifest, /android:allowBackup="false"/);
  assert.match(manifest, /android:exported="true"/);
  assert.match(activity, /file:\/\/\/android_asset\/index\.html/);
  assert.match(activity, /setJavaScriptEnabled\(true\)/);
  assert.match(activity, /setAllowUniversalAccessFromFileURLs\(false\)/);
  assert.match(activity, /Intent\.ACTION_VIEW/);
});

test("the Android workflow builds and uploads a sideloadable test APK", () => {
  const workflow = readProjectFile(".github", "workflows", "android.yml");
  const appGradle = readProjectFile("android", "app", "build.gradle");
  const settings = readProjectFile("android", "settings.gradle");
  const wrapper = readProjectFile("android", "gradle", "wrapper", "gradle-wrapper.properties");
  assert.match(workflow, /\.\/gradlew --no-daemon assembleDebug/);
  assert.match(workflow, /actions\/upload-artifact@v4/);
  assert.match(workflow, /packages: "platform-tools platforms;android-35 build-tools;35\.0\.0"/);
  assert.match(workflow, /name: ffxiv-guides-debug-apk/);
  assert.match(workflow, /path: android\/app\/build\/outputs\/apk\/debug\/app-debug\.apk/);
  assert.match(appGradle, /applicationId "app\.ffxiv\.dutyreference"/);
  assert.match(appGradle, /minSdk 23/);
  assert.match(settings, /dependencyResolutionManagement\s*\{\s*repositories\s*\{\s*google\(\)\s*mavenCentral\(\)\s*\}\s*\}/);
  assert.match(wrapper, /gradle-8\.9-bin\.zip/);
  assert.ok(fs.statSync(path.join(projectRoot, "android", "gradle", "wrapper", "gradle-wrapper.jar")).size > 0);
});
