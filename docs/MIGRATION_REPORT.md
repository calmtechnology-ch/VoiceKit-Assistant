# Rapport d'analyse préalable et de migration — VoiceKit Assistant v0.1.0

## 1. Origine exacte des sources

| Élément | Valeur |
|---|---|
| Dépôt source | `https://github.com/calmtechnology-ch/VoiceKit-Studio` |
| Tag source obligatoire | `v0.6.1` |
| Commit source vérifié | `23fa9e83a3d904082e8449e177ab057e41bb84a9` |
| Firmware source inclus | `VoiceKit-Studio v0.4.1` (générique) |
| Bibliothèque VoiceKit | `v0.6.7.2` (`https://github.com/calmtechnology-ch/VoiceKit.git#487d022d21aeec337d4309eabae9e777e78c01fa`) |
| Nouveau produit | **VoiceKit Assistant** (`VoiceKit-Assistant`, npm `voicekit-assistant`, `v0.1.0`) |
| Nouveau dépôt prévu | `https://github.com/calmtechnology-ch/VoiceKit-Assistant` |
| Nouvelle URL GitHub Pages | `https://calmtechnology-ch.github.io/VoiceKit-Assistant/` |
| Dépôt Git local | Historique indépendant sur branche `main`, aucun remote vers `VoiceKit-Studio` |

---

## 2. Distinction entre références commerciales et identifiants techniques

Cette migration n'effectue **aucun remplacement global aveugle**. Chaque occurrence a été classée en trois catégories :

1. **Identité commerciale & distribution (À ADAPTER)** : noms visibles, titres, versions, URLs GitHub/Pages, port local, clés `localStorage`, nom de paquet firmware, workflows CI/CD, documentation.
2. **Identifiants techniques de compatibilité (À PRÉSERVER)** : espaces NVS, protocole USB NDJSON v1, schéma de configuration v1, format des identifiants v1, table de partitions `default_16MB`, dépendance `VoiceKit v0.6.7.2` (commit `487d022`).
3. **Archives historiques de VoiceKit Studio (`docs/V0*.md`, `docs/QUICK_TEST_V0*.md`, `docs/mockups/`)** : conservées en référence ou non altérées de manière destructrice, la nouvelle documentation produit étant centralisée dans `README.md`, `README.fr.md`, `CHANGELOG.md`, `docs/MIGRATION_REPORT.md`, `docs/ARCHITECTURE.md`, `docs/QUICK_TESTS.md` et `docs/RELEASE_CHECKLIST.md`.

---

## 3. Inventaire détaillé par catégorie

### 3.1 Identité produit & versions (`VoiceKit Studio` / `VoiceKit-Studio` / `voicekit-studio` / `0.6.1` / `0.4.1`)

| Fichier | Référence source | Action prévue | Justification |
|---|---|---|---|
| `package.json` | `"name": "voicekit-studio"`, `"version": "0.6.1"` | `"name": "voicekit-assistant"`, `"version": "0.1.0"` | Identité npm et version indépendantes |
| `public/index.html` | `<title>`, footer `VoiceKit Studio v0.6.1`, header | `VoiceKit Assistant`, `v0.1.0`, slogan FR/EN | Identité Web Edition & Local Edition |
| `public/js/app.js` | `APP_VERSION = '0.6.1'`, messages toast & footer | `APP_VERSION = '0.1.0'`, `VoiceKit Assistant` | Cohérence version & interface |
| `public/js/views/homeView.js` | Titre, `aria-label`, slogan d'accueil | `VoiceKit Assistant` + slogan FR/EN | Page d'accueil produit |
| `public/js/views/infoDialog.js` | Textes confidentialité et aide USB | `VoiceKit Assistant`, port `3001` | Cohérence messages utilisateur |
| `public/js/views/advancedSettingsDialog.js` | Labels firmware connecté/installé | `VoiceKit Assistant` | Affichage paramètres avancés |
| `public/js/views/deviceView.js` | Libellés et messages appareil | `VoiceKit Assistant` | Vue Mon CoreS3 |
| `public/js/setup/setupWizard.js` | Titre et bouton de fin d'assistant | `VoiceKit Assistant` | Configuration guidée |
| `public/js/simple/simpleView.js` | Libellé réinitialisation | `VoiceKit Assistant` | Cohérence UI |
| `public/js/diagnostics.js` | `application: 'VoiceKit-Studio v0.4.0'` | `application: 'VoiceKit-Assistant v0.1.0'` | Export diagnostics |
| `public/js/english.js` | Chaînes EN contenant `VoiceKit Studio` | Traductions EN `VoiceKit Assistant` + slogan EN | Parité FR/EN complète |
| `public/js/errors/userMessages.js` | Messages d'erreur mentionnant le produit | `VoiceKit Assistant` | Messages utilisateur |
| `public/js/firmware/firmwareDialog.js` | Textes de la boîte de dialogue firmware | `VoiceKit Assistant` | Installation / mise à jour |
| `public/js/firmware/firmwareManifest.js` | `EXPECTED_PRODUCT = 'VoiceKit-Studio'` | `EXPECTED_PRODUCT = 'VoiceKit-Assistant'` | Validation des manifestes |
| `public/js/firmware/firmwareReleaseManager.js` | `GITHUB_REPO = 'calmtechnology-ch/VoiceKit-Studio'` | `GITHUB_REPO = 'calmtechnology-ch/VoiceKit-Assistant'` | Découverte des releases |
| `start.bat` | Titre, `v0.6.1`, port `3000` | `VoiceKit-Assistant v0.1.0`, port `3001` | Coexistence locale |
| `CoreS3-FR-EN.bat` | Libellés `VoiceKit Studio` / `0.4.1` | `VoiceKit Assistant` / `0.1.0` | Utilitaire flash local |

### 3.2 Chemins GitHub Pages et distribution Web

| Fichier | Référence source | Action prévue |
|---|---|---|
| `playwright.web.config.mjs` | `--base-path /VoiceKit-Studio` | `--base-path /VoiceKit-Assistant` |
| `tests/e2e-web/web-edition.spec.mjs` | `/VoiceKit-Studio/` | `/VoiceKit-Assistant/` |
| `tests/v060-web-edition.test.mjs` | `https://calmtechnology-ch.github.io/VoiceKit-Studio/` | `https://calmtechnology-ch.github.io/VoiceKit-Assistant/` |
| `tools/build-web.mjs` | Remplacement footer `VoiceKit Studio` | Remplacement footer `VoiceKit Assistant` |
| `tools/verify-web.mjs` | Contrôle footer `VoiceKit Studio` | Contrôle footer `VoiceKit Assistant` |
| `tools/preview-web.mjs` | Commentaire `--base-path /VoiceKit-Studio` | `--base-path /VoiceKit-Assistant` |
| `public/js/platform/resourceResolver.js` | Commentaire `/VoiceKit-Studio/` | `/VoiceKit-Assistant/` (résolution relative préservée) |

### 3.3 Identifiants des firmwares et protocole USB

| Élément | Valeur source | Valeur cible | Compatibilité |
|---|---|---|---|
| `kFirmwareName` (`firmware/include/Version.h`) | `"VoiceKit-Studio"` | `"VoiceKit-Assistant"` | Identité produit officielle du firmware |
| `kFirmwareVersion` (`firmware/include/Version.h`) | `"0.4.1"` | `"0.1.0"` | Version initiale VoiceKit Assistant |
| `kVoiceKitExpectedVersion` | `"0.6.7.2"` | `"0.6.7.2"` (inchangé) | Reproductibilité bibliothèque VoiceKit |
| `kProtocolVersion` | `1` | `1` (inchangé) | Protocole NDJSON USB v1 strictement conservé |
| `kConfigSchemaVersion` | `1` | `1` (inchangé) | Schéma de configuration conservé |
| `kCredentialsFormatVersion` | `1` | `1` (inchangé) | Format NVS des identifiants conservé |
| Identification Web Serial (`serialClient.js`, `viewRouter.js`) | `firmware === 'VoiceKit-Studio'` | `firmware === 'VoiceKit-Assistant'` | Vérification stricte de l'identité VoiceKit Assistant |
| Écran CoreS3 (`DisplayUI.cpp`, `SetupManager.cpp`) | `"VoiceKit"` / `"VoiceKit Studio"` | `"VoiceKit Assistant"` (FR/EN) | Identité visuelle sur le CoreS3 |
| Paquet générique | `firmware-packages/generic/voicekit-studio-v0.4.1-generic/` | `firmware-packages/generic/voicekit-assistant-v0.1.0-generic/` | Nouveau paquet compilé avec binaires et SHA-256 recalculés |
| `firmware-packages/generic/latest.json` | Pointe vers `voicekit-studio-v0.4.1-generic` | Pointe vers `voicekit-assistant-v0.1.0-generic` (`v0.1.0`) | Actualisé par `npm run firmware:build:generic` |

### 3.4 Indépendance locale : clés `localStorage` et port réseau

| Élément | Valeur source (VoiceKit Studio) | Valeur cible (VoiceKit Assistant) | Effet |
|---|---|---|---|
| Port local par défaut (`server.js`, `start.bat`) | `3000` (`http://127.0.0.1:3000`) | `3001` (`http://127.0.0.1:3001`) | Coexistence simultanée sur la même machine + isolation d'origine navigateur |
| Clé langue (`public/js/language.js`) | `voicekit.studio.locale` | `voicekit.assistant.locale` | Préférence de langue indépendante |
| Clé profils personnalisés (`public/js/profiles.js`) | `voicekit_studio_custom_profiles_v1` | `voicekit_assistant_custom_profiles_v1` | Profils personnalisés indépendants |
| Clé appareils connus (`public/js/serial/knownDevicesStore.js`) | `voicekit_studio_known_devices_v1` | `voicekit_assistant_known_devices_v1` | Historique des CoreS3 indépendant |

### 3.5 Espaces de stockage NVS sur le CoreS3 (PRÉSERVÉS)

| Fichier | Constante | Valeur | Décision |
|---|---|---|---|
| `firmware/include/ConfigManager.h` | `kNvsNamespace` | `"vkstudio"` | **Conservé** pour préserver les paramètres utilisateur existants lors d'une mise à jour |
| `firmware/include/CredentialsManager.h` | `kNvsNamespace` | `"vkcreds"` | **Conservé** pour préserver Wi-Fi et clés API lors d'une mise à jour sans effacement NVS |
| `firmware/include/*.h` / `firmware/src/*.cpp` | `namespace vkstudio`, `struct StudioConfig` | Inchangés en interne | Évite toute régression interne sans impacter le protocole ni l'interface |

> **Règle de sécurité NVS** : le flashage en mode mise à jour (`update`) écrit uniquement la partition application (`firmware.bin` à `0x10000`) et ne touche jamais la zone NVS (`0x9000..0xe000`). Le validateur de manifeste (`firmwareValidator.js`) continue de bloquer tout binaire empiétant sur la NVS.

### 3.6 Scripts de compilation, distribution et GitHub Actions

| Fichier | Adaptation prévue |
|---|---|
| `tools/build-generic-firmware.mjs` | Génère `firmware-packages/generic/voicekit-assistant-v0.1.0-generic/`, produit `VoiceKit-Assistant`, met à jour `latest.json`, vérifie l'absence totale de secrets |
| `tools/build-firmware-package.mjs` | Aligne le produit par défaut (`VoiceKit-Assistant`) et le préfixe `voicekit-assistant-v...` |
| `tools/build-web.mjs` | Génère `dist-web/` avec l'identité `VoiceKit Assistant v0.1.0 · Web Edition · CalmTechnology` |
| `tools/verify-web.mjs` | Vérifie l'identité `VoiceKit Assistant`, l'absence de secrets et l'absence de références `localhost` |
| `.github/workflows/build-cores3.yml` | Déclencheur `main` + `workflow_dispatch`, nom adapté à VoiceKit Assistant, build générique + Web + tests |
| `.github/workflows/deploy-web.yml` | Déploiement GitHub Pages de **VoiceKit Assistant Web Edition** sans dépendance à un chemin local développeur |

### 3.7 Tests automatisés

Les **80 tests** de la version source (`tests/*.test.mjs`, `tests/e2e/*.spec.mjs`, `tests/e2e-web/*.spec.mjs`) sont intégralement conservés et adaptés à l'identité `VoiceKit Assistant v0.1.0`, complétés par une nouvelle suite dédiée (`tests/v010-voicekit-assistant.test.mjs`) vérifiant :

- L'identification produit `VoiceKit Assistant` / `VoiceKit-Assistant` ;
- La version `0.1.0` (package, Web, firmware, manifeste) ;
- Le port local par défaut `3001` (`server.js` et `start.bat`) ;
- L'indépendance des clés `localStorage` vis-à-vis de VoiceKit Studio ;
- Les chemins GitHub Pages `/VoiceKit-Assistant/` ;
- La validation cryptographique SHA-256 et structurelle du nouveau paquet firmware générique ;
- L'absence de secrets dans la distribution ;
- La cohérence complète entre `firmware/include/Version.h`, `firmware-packages/generic/latest.json`, `manifest.json` et l'interface Web.
