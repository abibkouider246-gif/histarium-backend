const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Test route
app.get('/', (req, res) => {
  res.json({ message: "Histarium backend online" });
});

// Exemple : champs historiographiques
app.get('/fields', (req, res) => {
  res.json({
    politiques: ["gouvernance", "institutions", "conflits"],
    sociaux: ["classes", "migrations", "inégalités"],
    culturels: ["arts", "religions", "symboles"],
    économiques: ["production", "échanges", "travail"],
    environnementaux: ["climat", "écosystèmes", "ressources"]
  });
});

// Exemple : auteurs
app.get('/authors', (req, res) => {
  res.json([
    { nom: "Fernand Braudel", domaine: "Histoire longue durée" },
    { nom: "Paul Ricœur", domaine: "Herméneutique" },
    { nom: "Michel Foucault", domaine: "Archéologie du savoir" }
  ]);
});

// Exemple : récits
app.get('/stories', (req, res) => {
  res.json([
    { titre: "Récit politique", type: "politique" },
    { titre: "Récit social", type: "social" },
    { titre: "Récit culturel", type: "culturel" }
  ]);
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log("Histarium backend running on port " + PORT);
});
