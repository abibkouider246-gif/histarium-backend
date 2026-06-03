# Histarium V6 — Backend

Ce dossier contient le serveur backend d’Histarium V6.  
Il utilise **Node.js**, **Express**, **CORS** et **fs-extra** pour gérer les données locales.

## 📁 Structure

- `server.js` — Point d’entrée du serveur.
- `package.json` — Dépendances backend.
- `data/` — Fichiers JSON persistants :
  - `events.json`
  - `recits.json`
  - `sources.json`
  - `versions.json`
  - `deposium.json`
  - `auteurs.json`
  - `config.json`

## 🚀 Lancer le serveur

```bash
npm install
npm start
