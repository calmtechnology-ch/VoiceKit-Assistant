# VoiceKit Assistant v0.1.0

**Créez votre propre assistant vocal IA en quelques minutes.**

[English version (README.md)](README.md)

**VoiceKit Assistant** vous permet de créer, configurer, tester et sauvegarder votre propre assistant vocal IA autonome sur un **M5Stack CoreS3**, sans aucune programmation.

VoiceKit Assistant est distribué en **deux éditions à partir du même code source** :
- **Web Edition** (`dist-web/`) : application Web statique HTTPS autonome (`https://calmtechnology-ch.github.io/VoiceKit-Assistant/`), utilisable directement dans Google Chrome ou Microsoft Edge sans installation locale.
- **Local Edition** (`server.js` / `start.bat`) : édition locale Node.js sur `http://127.0.0.1:3001`, conçue pour coexister sur le même ordinateur que VoiceKit Studio (`http://127.0.0.1:3000`).

---

## Différence entre les projets de l'écosystème

| Projet | Rôle |
|---|---|
| **[VoiceKit](https://github.com/calmtechnology-ch/VoiceKit)** | Bibliothèque vocale C++17 / Arduino pour M5Stack CoreS3 (`v0.6.7.2`) |
| **[VoiceKit Studio](https://github.com/calmtechnology-ch/VoiceKit-Studio)** | Environnement de découverte et d'exploration de VoiceKit |
| **VoiceKit Assistant** | Produit dédié à la création et à la personnalisation de votre propre assistant vocal IA autonome |

> **Origine technique** : VoiceKit Assistant v0.1.0 a été initialisé comme projet indépendant à partir de VoiceKit Studio `v0.6.1` (commit `23fa9e83a3d904082e8449e177ab057e41bb84a9`), en conservant l'équivalence fonctionnelle, le protocole USB NDJSON v1, la compatibilité NVS et la bibliothèque `VoiceKit v0.6.7.2`.

---

## Ce dont vous avez besoin

- 1 × **M5Stack CoreS3**
- 1 × câble **USB-C de données** relié à votre ordinateur
- 1 × réseau **Wi-Fi 2,4 GHz** avec accès Internet
- 1 × clé API **Google Gemini** ou **OpenAI** (une seule suffit pour commencer)
- **Google Chrome** ou **Microsoft Edge** sur ordinateur (Windows 11 recommandé)

---

## Démarrage rapide (Utilisateur)

1. **Ouvrir VoiceKit Assistant** dans **Google Chrome** ou **Microsoft Edge** :
   - **Web Edition (HTTPS)** : [https://calmtechnology-ch.github.io/VoiceKit-Assistant/](https://calmtechnology-ch.github.io/VoiceKit-Assistant/)
   - **Local Edition** : double-cliquez sur **`start.bat`** (ou exécutez `npm install` puis `npm start`) et ouvrez **`http://127.0.0.1:3001`**.
2. **Brancher votre CoreS3** en USB-C et cliquer sur **Connecter mon CoreS3** pour autoriser l'accès USB dans le navigateur.
3. **Installer le firmware depuis le navigateur** : cliquez sur **Installer ou récupérer VoiceKit** si votre CoreS3 n'exécute pas encore le firmware VoiceKit Assistant `v0.1.0`.
4. **Configurer le Wi-Fi et votre fournisseur IA** (Gemini Live ou OpenAI Realtime), choisir la voix, la langue (FR / EN) et personnaliser les instructions de votre assistant.
5. **Tester et utiliser en autonomie** : parlez à votre assistant, vérifiez la sauvegarde automatique en NVS, puis débranchez le câble USB de données pour utiliser votre CoreS3 sans ordinateur.

---

## Commandes développeur et mainteneur

Nécessite **Node.js LTS 18+** (et **PlatformIO** pour la compilation du firmware) :

```powershell
npm ci                         # Installer les dépendances reproductibles
npm run firmware:build:generic # Compiler le firmware générique CoreS3 v0.1.0 (sans secrets)
npm start                      # Démarrer la Local Edition sur http://127.0.0.1:3001
npm test                       # Exécuter les tests unitaires Node.js
npm run build:web              # Construire la Web Edition statique dans dist-web/
npm run verify:web             # Vérifier intégrité, SHA-256, CSP, zéro secret et zéro /api/*
npm run preview:web -- --base-path /VoiceKit-Assistant --port 4173
npm run test:e2e               # Exécuter les tests E2E Playwright (Local Edition)
npm run test:web               # Exécuter les tests E2E Playwright (Web Edition)
```

---

## Documentation

- [README.md](README.md) — English documentation
- [CHANGELOG.md](CHANGELOG.md) — Historique des versions
- [docs/MIGRATION_REPORT.md](docs/MIGRATION_REPORT.md) — Analyse préalable et origine technique
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — Architecture complète (Web Edition, Local Edition & Firmware `v0.1.0`)
- [docs/QUICK_TESTS.md](docs/QUICK_TESTS.md) — 6 tests matériels courts (`QUICK-01` à `QUICK-06`)
- [docs/RELEASE_CHECKLIST.md](docs/RELEASE_CHECKLIST.md) — Checklist avant publication et déploiement GitHub Pages
- [docs/PROTOCOL.md](docs/PROTOCOL.md) — Protocole USB NDJSON v1
- [docs/WEB_SECURITY.md](docs/WEB_SECURITY.md) & [docs/CREDENTIALS_SECURITY.md](docs/CREDENTIALS_SECURITY.md) — Confidentialité et sécurité des identifiants

---

## Licence

Licence MIT — © calmtechnology-ch.
