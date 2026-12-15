# Changelog — VoiceKit Assistant

Toutes les évolutions notables de **VoiceKit Assistant** sont documentées dans ce fichier.

---

## [0.1.0] — Initialisation du projet indépendant

### Origine technique
- Projet créé de manière totalement indépendante à partir de **VoiceKit Studio v0.6.1** (tag `v0.6.1`, commit `23fa9e83a3d904082e8449e177ab057e41bb84a9`), sans fork GitHub et sans lien Git avec le dépôt d'origine.
- Bibliothèque vocale **VoiceKit v0.6.7.2** conservée à sa révision exacte (`487d022d21aeec337d4309eabae9e777e78c01fa`) sans aucune modification.

### Identité et indépendance
- Nouvelle identité produit : **VoiceKit Assistant** (`VoiceKit-Assistant`, paquet npm `voicekit-assistant`, version `0.1.0`).
- Slogans FR/EN intégrés à la page d'accueil et aux traductions.
- Port local dédié **`3001`** (`http://127.0.0.1:3001`) dans `server.js` et `start.bat` pour coexister avec VoiceKit Studio (`3000`).
- Clés `localStorage` indépendantes (`voicekit.assistant.locale`, `voicekit_assistant_custom_profiles_v1`, `voicekit_assistant_known_devices_v1`).
- Base path GitHub Pages préparé pour `https://calmtechnology-ch.github.io/VoiceKit-Assistant/`.

### Firmware CoreS3 v0.1.0
- Nouveau firmware générique **VoiceKit-Assistant v0.1.0** compilé avec PlatformIO (`m5stack-cores3-generic`), sans aucun secret utilisateur.
- Paquet générique généré dans `firmware-packages/generic/voicekit-assistant-v0.1.0-generic/` avec empreintes SHA-256 et `latest.json` actualisés.
- Écran de démarrage, en-tête, numéro de version et messages FR/EN adaptés à **VoiceKit Assistant**.
- Espaces NVS (`vkstudio` et `vkcreds`) et protocole USB NDJSON v1 intégralement préservés pour ne jamais effacer les réglages utilisateur existants.

### Qualité, CI/CD et documentation
- Conservation intégrale des tests automatisés de la base source et ajout d'une suite dédiée `tests/v010-voicekit-assistant.test.mjs`.
- Workflows GitHub Actions adaptés (`build-cores3.yml`, `deploy-web.yml`) sans dépendance à un chemin local développeur.
- Documentation complète : `README.md`, `README.fr.md`, `CHANGELOG.md`, `docs/MIGRATION_REPORT.md`, `docs/ARCHITECTURE.md`, `docs/QUICK_TESTS.md`, `docs/RELEASE_CHECKLIST.md`.
