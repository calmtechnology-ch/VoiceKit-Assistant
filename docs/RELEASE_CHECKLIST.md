# Checklist de release — VoiceKit Assistant v0.1.0

## 1. Intégrité du dépôt et sécurité

- [ ] Dépôt Git indépendant sur branche `main` (aucun remote vers `VoiceKit-Studio`)
- [ ] Aucun fichier `firmware/include/secrets.h` suivi ou présent dans Git
- [ ] Aucune clé API ni mot de passe Wi-Fi dans `dist-web/`, `firmware-packages/` ou les captures de tests
- [ ] `.gitignore` exclut `secrets.h`, `.env*`, `firmware-packages/local/`, `*.bin`, `dist-web/` et `node_modules/`
- [ ] Licences et mentions d'attribution conservées

## 2. Firmware générique CoreS3

- [ ] `firmware/include/Version.h` déclare `VoiceKit-Assistant` et `0.1.0`
- [ ] Dépendance `VoiceKit` épinglée à la révision `487d022d21aeec337d4309eabae9e777e78c01fa` (`v0.6.7.2`)
- [ ] `npm run firmware:build:generic` compile sans erreur
- [ ] Paquet généré dans `firmware-packages/generic/voicekit-assistant-v0.1.0-generic/` (`bootloader.bin`, `partitions.bin`, `boot_app0.bin`, `firmware.bin`, `manifest.json`)
- [ ] `firmware-packages/generic/latest.json` actualisé avec `voicekit-assistant-v0.1.0-generic` et `0.1.0`
- [ ] Empreintes SHA-256 et plages mémoire vérifiées (zone NVS `0x9000..0xe000` protégée)

## 3. Application Web & Local Edition

- [ ] `package.json`, `public/index.html`, `public/js/views/viewRouter.js` alignés sur `0.1.0`
- [ ] Port local par défaut `3001` (`server.js` et `start.bat`)
- [ ] Clés `localStorage` indépendantes de VoiceKit Studio
- [ ] `npm ci` exécuté avec succès
- [ ] `npm test` : 100 % PASS
- [ ] `npm run build:web` : 100 % PASS
- [ ] `npm run verify:web` : 100 % PASS
- [ ] `npm run test:e2e` : 100 % PASS
- [ ] `npm run test:web` : 100 % PASS

## 4. Tests matériels QUICK (sur M5Stack CoreS3 physique)

- [ ] `QUICK-01` — Démarrage (identité & version `v0.1.0`)
- [ ] `QUICK-02` — Installation du firmware générique `v0.1.0`
- [ ] `QUICK-03` — Connexion USB et identification `VoiceKit-Assistant`
- [ ] `QUICK-04` — Configuration Wi-Fi & fournisseur IA
- [ ] `QUICK-05` — Conversation vocale complète
- [ ] `QUICK-06` — Autonomie sans ordinateur et persistance NVS

## 5. Publication (manuelle uniquement, après validation matérielle)

- [ ] Créer le dépôt `https://github.com/calmtechnology-ch/VoiceKit-Assistant`
- [ ] Pousser la branche `main`
- [ ] Activer GitHub Pages (Source : GitHub Actions)
- [ ] Déclencher manuellement `.github/workflows/deploy-web.yml` (`verify_only: false`)
- [ ] Vérifier `https://calmtechnology-ch.github.io/VoiceKit-Assistant/` dans Chrome/Edge
