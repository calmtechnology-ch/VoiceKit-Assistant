# Tests matériels courts (QUICK) — VoiceKit Assistant v0.1.0

Ce document définit les **6 tests matériels courts** à exécuter sur un **M5Stack CoreS3** physique avant toute validation de version.

> **Règle absolue** : aucun test matériel ne peut être déclaré `PASS` sans exécution et validation réelle par l'utilisateur sur un M5Stack CoreS3 physique.

| ID | Nom | Statut initial |
|---|---|---|
| `QUICK-01` | Démarrage | NON TESTÉ |
| `QUICK-02` | Installation | NON TESTÉ |
| `QUICK-03` | Connexion USB | NON TESTÉ |
| `QUICK-04` | Configuration | NON TESTÉ |
| `QUICK-05` | Conversation | NON TESTÉ |
| `QUICK-06` | Autonomie | NON TESTÉ |

---

## Prérequis

- 1 × M5Stack CoreS3
- 1 × câble USB-C de données
- 1 × alimentation USB autonome (pour `QUICK-06`)
- Google Chrome ou Microsoft Edge (Windows 11 recommandé)
- Réseau Wi-Fi 2,4 GHz + clé API Gemini ou OpenAI valide

---

## QUICK-01 — Démarrage

- **Objectif** : vérifier l'identité **VoiceKit Assistant** et la version **`v0.1.0`**.
- **Procédure** :
  1. Lancer `start.bat` (ou `npm start`) et ouvrir `http://127.0.0.1:3001` (ou la Web Edition).
  2. Vérifier le titre du navigateur (`VoiceKit Assistant v0.1.0`), l'en-tête (`VoiceKit Assistant`), le slogan et le pied de page (`VoiceKit Assistant v0.1.0 · Local Edition · CalmTechnology`).
  3. Tester la bascule **FR / EN** et vérifier la mise à jour du slogan et des libellés.
- **Critère PASS** : identité `VoiceKit Assistant`, version `0.1.0` et traductions FR/EN conformes, aucune erreur console.

## QUICK-02 — Installation

- **Objectif** : installer le nouveau firmware générique **VoiceKit-Assistant v0.1.0** sur le CoreS3 depuis le navigateur.
- **Procédure** :
  1. Brancher le CoreS3 en USB-C et cliquer sur **Installer ou récupérer VoiceKit**.
  2. Vérifier que le paquet détecté correspond à `v0.1.0` (`VoiceKit-Assistant`).
  3. Lancer l'installation et attendre le redémarrage automatique du CoreS3.
- **Critère PASS** : flashage terminé sans erreur, l'écran du CoreS3 affiche **VoiceKit Assistant** et **`v0.1.0`**.

## QUICK-03 — Connexion USB

- **Objectif** : vérifier la détection et l'identification du CoreS3 par Web Serial.
- **Procédure** :
  1. Cliquer sur **Connecter mon CoreS3** et sélectionner le port série du CoreS3.
  2. Vérifier le passage automatique à la vue de configuration ou à **Mon assistant**.
  3. Ouvrir **Mon CoreS3** et vérifier la version du firmware (`v0.1.0`) et la version de VoiceKit (`v0.6.7.2`).
- **Critère PASS** : CoreS3 reconnu comme `VoiceKit-Assistant v0.1.0`, protocole `v1`, aucune déconnexion intempestive.

## QUICK-04 — Configuration

- **Objectif** : configurer le réseau Wi-Fi et un fournisseur IA (Gemini Live ou OpenAI Realtime).
- **Procédure** :
  1. Saisir le réseau Wi-Fi 2,4 GHz et valider l'autorisation USB sur l'écran tactile du CoreS3 si demandée.
  2. Sélectionner Gemini Live ou OpenAI Realtime et saisir une clé API valide.
  3. Choisir une voix, une langue (FR ou EN) et personnaliser les instructions de l'assistant.
  4. Vérifier l'indicateur de sauvegarde automatique en NVS.
- **Critère PASS** : Wi-Fi connecté, fournisseur IA opérationnel, aucune clé API ni mot de passe Wi-Fi exposé dans les journaux ou le stockage navigateur.

## QUICK-05 — Conversation

- **Objectif** : effectuer une conversation vocale complète.
- **Procédure** :
  1. Appuyer sur **PARLER** (sur l'écran tactile du CoreS3 ou dans l'interface Web).
  2. Poser une question vocale claire et terminer la capture.
  3. Écouter la réponse audio sur le haut-parleur du CoreS3.
- **Critère PASS** : capture micro, traitement IA et restitution audio clairs, sans crash ni blocage.

## QUICK-06 — Autonomie

- **Objectif** : vérifier la persistance NVS et le fonctionnement autonome sans ordinateur.
- **Procédure** :
  1. Déconnecter le câble USB de données reliant le CoreS3 à l'ordinateur.
  2. Redémarrer le CoreS3 sur batterie ou avec une alimentation USB adaptée (sans PC).
  3. Attendre la reconnexion Wi-Fi automatique et lancer une conversation vocale depuis l'écran tactile.
- **Critère PASS** : les réglages (Wi-Fi, clé API, voix, langue, instructions) sont conservés après redémarrage et la conversation vocale fonctionne sans ordinateur.
