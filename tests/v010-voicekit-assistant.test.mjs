import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

import { APP_VERSION } from '../public/js/views/viewRouter.js';
import { EXPECTED_PRODUCT } from '../public/js/firmware/firmwareManifest.js';
import { validateManifestStructure } from '../public/js/firmware/firmwareValidator.js';
import { GITHUB_REPO } from '../public/js/firmware/firmwareReleaseManager.js';
import { KNOWN_DEVICES_STORAGE_KEY } from '../public/js/serial/knownDevicesStore.js';
import { translate } from '../public/js/language.js';

const ROOT = path.resolve('.');

test('v0.1.0 — Identité produit VoiceKit Assistant et version 0.1.0', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  const html = fs.readFileSync(path.join(ROOT, 'public', 'index.html'), 'utf8');

  assert.equal(pkg.name, 'voicekit-assistant');
  assert.equal(pkg.version, '0.1.0');
  assert.equal(APP_VERSION, '0.1.0');
  assert.equal(EXPECTED_PRODUCT, 'VoiceKit-Assistant');
  assert.equal(GITHUB_REPO, 'calmtechnology-ch/VoiceKit-Assistant');
  assert.match(html, /<title>VoiceKit Assistant v0\.1\.0<\/title>/);
  assert.match(html, /<b>VoiceKit<\/b> Assistant/);
  assert.match(html, /VoiceKit Assistant v0\.1\.0 · Local Edition · CalmTechnology/);
  assert.equal(
    translate('Créez votre propre assistant vocal IA en quelques minutes.'),
    'Create your own AI voice assistant in minutes.'
  );
});

test('v0.1.0 — Port local 3001 pour coexistence avec VoiceKit Studio', () => {
  const serverSrc = fs.readFileSync(path.join(ROOT, 'server.js'), 'utf8');
  const startBat = fs.readFileSync(path.join(ROOT, 'start.bat'), 'utf8');

  assert.match(serverSrc, /Number\(process\.env\.PORT\)\s*\|\|\s*3001/);
  assert.match(serverSrc, /VoiceKit-Assistant v/);
  assert.match(startBat, /http:\/\/127\.0\.0\.1:3001/);
  assert.match(startBat, /VoiceKit-Assistant v0\.1\.0/);
  assert.doesNotMatch(startBat, /127\.0\.0\.1:3000/);
});

test('v0.1.0 — Indépendance des clés localStorage vis-à-vis de VoiceKit Studio', () => {
  const langSrc = fs.readFileSync(path.join(ROOT, 'public', 'js', 'language.js'), 'utf8');
  const profilesSrc = fs.readFileSync(path.join(ROOT, 'public', 'js', 'profiles.js'), 'utf8');

  assert.equal(KNOWN_DEVICES_STORAGE_KEY, 'voicekit_assistant_known_devices_v1');
  assert.match(langSrc, /'voicekit\.assistant\.locale'/);
  assert.match(profilesSrc, /'voicekit_assistant_custom_profiles_v1'/);
  assert.doesNotMatch(langSrc, /voicekit\.studio\.locale/);
  assert.doesNotMatch(profilesSrc, /voicekit_studio_custom_profiles_v1/);
});

test('v0.1.0 — Chemins GitHub Pages préparés pour /VoiceKit-Assistant/', () => {
  const pwWeb = fs.readFileSync(path.join(ROOT, 'playwright.web.config.mjs'), 'utf8');
  const readmeEn = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
  const readmeFr = fs.readFileSync(path.join(ROOT, 'README.fr.md'), 'utf8');

  assert.match(pwWeb, /--base-path \/VoiceKit-Assistant/);
  assert.match(pwWeb, /\/VoiceKit-Assistant\//);
  assert.match(readmeEn, /https:\/\/calmtechnology-ch\.github\.io\/VoiceKit-Assistant\//);
  assert.match(readmeFr, /https:\/\/calmtechnology-ch\.github\.io\/VoiceKit-Assistant\//);
});

test('v0.1.0 — Validation du paquet firmware générique et cohérence avec Version.h', () => {
  const versionH = fs.readFileSync(path.join(ROOT, 'firmware', 'include', 'Version.h'), 'utf8');
  const fwName = versionH.match(/kFirmwareName\s*=\s*"([^"]+)"/)?.[1];
  const fwVersion = versionH.match(/kFirmwareVersion\s*=\s*"([^"]+)"/)?.[1];
  const vkVersion = versionH.match(/kVoiceKitExpectedVersion\s*=\s*"([^"]+)"/)?.[1];

  assert.equal(fwName, 'VoiceKit-Assistant');
  assert.equal(fwVersion, '0.1.0');
  assert.equal(vkVersion, '0.6.7.2');

  const latestPath = path.join(ROOT, 'firmware-packages', 'generic', 'latest.json');
  assert.equal(fs.existsSync(latestPath), true, 'firmware-packages/generic/latest.json doit exister');
  const latest = JSON.parse(fs.readFileSync(latestPath, 'utf8'));
  assert.equal(latest.packageDir, 'voicekit-assistant-v0.1.0-generic');
  assert.equal(latest.firmwareVersion, '0.1.0');
  assert.equal(latest.voiceKitVersion, '0.6.7.2');

  const pkgDir = path.join(ROOT, 'firmware-packages', 'generic', latest.packageDir);
  const manifestPath = path.join(pkgDir, 'manifest.json');
  assert.equal(fs.existsSync(manifestPath), true, 'manifest.json du paquet générique doit exister');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

  assert.equal(manifest.product, 'VoiceKit-Assistant');
  assert.equal(manifest.firmwareVersion, '0.1.0');
  assert.equal(manifest.voiceKitVersion, '0.6.7.2');
  assert.equal(manifest.containsSecrets, false);
  assert.equal(manifest.nvsPreservedOnUpdate, true);

  const check = validateManifestStructure(manifest);
  assert.equal(check.valid, true, `Manifeste invalide : ${check.errors.join(', ')}`);

  for (const file of manifest.files) {
    const binPath = path.join(pkgDir, file.path);
    assert.equal(fs.existsSync(binPath), true, `Binaire manquant : ${file.path}`);
    const buf = fs.readFileSync(binPath);
    assert.equal(buf.byteLength, file.size, `Taille incohérente pour ${file.path}`);
    const actualSha = crypto.createHash('sha256').update(buf).digest('hex');
    assert.equal(actualSha, file.sha256, `SHA-256 incohérent pour ${file.path}`);
  }
});

test('v0.1.0 — Absence de secrets dans le dépôt et préservation des espaces NVS', () => {
  assert.equal(
    fs.existsSync(path.join(ROOT, 'firmware', 'include', 'secrets.h')),
    false,
    'Aucun firmware/include/secrets.h personnel ne doit être présent'
  );

  const configH = fs.readFileSync(path.join(ROOT, 'firmware', 'include', 'ConfigManager.h'), 'utf8');
  const credsH = fs.readFileSync(path.join(ROOT, 'firmware', 'include', 'CredentialsManager.h'), 'utf8');
  assert.match(configH, /kNvsNamespace\s*=\s*"vkstudio"/);
  assert.match(credsH, /kNvsNamespace\s*=\s*"vkcreds"/);

  const pioIni = fs.readFileSync(path.join(ROOT, 'firmware', 'platformio.ini'), 'utf8');
  assert.match(
    pioIni,
    /https:\/\/github\.com\/calmtechnology-ch\/VoiceKit\.git#487d022d21aeec337d4309eabae9e777e78c01fa/
  );
});
