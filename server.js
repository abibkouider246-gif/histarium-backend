import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Point de Vérité
app.get("/point-de-verite", (req, res) => {
  res.json({
    configuration: "Configuration générée automatiquement par l’Histarium.",
    domaines: ["politique", "social", "culturel"],
    structures: ["structure A", "structure B", "structure C"]
  });
});

// Route de test
app.get("/", (req, res) => {
  res.send("Histarium backend opérationnel.");
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Backend Histarium actif sur le port ${PORT}`);
});
