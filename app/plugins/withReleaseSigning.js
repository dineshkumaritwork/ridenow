// Expo config plugin: signs release builds with an upload keystore whose location and
// passwords come from Gradle properties (e.g. ~/.gradle/gradle.properties), never from the repo.
//   RIDENOW_STORE_FILE, RIDENOW_STORE_PASSWORD, RIDENOW_KEY_ALIAS, RIDENOW_KEY_PASSWORD
// Without them, release builds fall back to the debug keystore (installable, not store-ready).
const { withAppBuildGradle } = require('expo/config-plugins');

const SIGNING = `
        release {
            if (project.hasProperty('RIDENOW_STORE_FILE')) {
                storeFile file(RIDENOW_STORE_FILE)
                storePassword RIDENOW_STORE_PASSWORD
                keyAlias RIDENOW_KEY_ALIAS
                keyPassword RIDENOW_KEY_PASSWORD
            }
        }`;

module.exports = function withReleaseSigning(config) {
  return withAppBuildGradle(config, cfg => {
    let g = cfg.modResults.contents;
    if (!g.includes('RIDENOW_STORE_FILE')) {
      g = g.replace(/signingConfigs \{/, `signingConfigs {${SIGNING}`);
      g = g.replace(
        /(release \{[^}]*?)signingConfig signingConfigs\.debug/,
        "$1signingConfig project.hasProperty('RIDENOW_STORE_FILE') ? signingConfigs.release : signingConfigs.debug",
      );
    }
    cfg.modResults.contents = g;
    return cfg;
  });
};
