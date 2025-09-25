const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = 3000;
const TOKEN = process.env.METEO_TOKEN;

// Active CORS pour toutes les routes
app.use(cors());

// Liste des villes tchadiennes
const villes = {
  ndjamena: { name: "N'Djamena", lat: 12.1348, lon: 15.0557 },
  moundou: { name: "Moundou", lat: 8.5667, lon: 16.0833 },
  sarh: { name: "Sarh", lat: 9.15, lon: 18.3833 },
  abeche: { name: "Abéché", lat: 13.847, lon: 20.8461 },
  mongo: { name: "Mongo", lat: 12.1844, lon: 18.6939 },
};

// Route test
app.get("/", (req, res) => {
  res.send("API météo Tchad en marche");
});

// Route météo
app.get("/api/weather", async (req, res) => {
  const city = req.query.city || "ndjamena";
  const ville = villes[city];

  if (!ville) {
    return res.status(400).json({ erreur: "Ville inconnue" });
  }

  try {
    const response = await axios.get("https://api.open-meteo.com/v1/forecast", {
      params: {
        latitude: ville.lat,
        longitude: ville.lon,
        daily: "temperature_2m_min,temperature_2m_max,weathercode",
        timezone: "auto",
      },
    });

    res.json({
      ville: ville.name,
      previsions: response.data.daily,
    });
  } catch (error) {
    console.error("Erreur API:", error.message);
    res.status(500).json({ erreur: "Impossible de récupérer la météo" });
  }
});

app.listen(PORT, () => {
  console.log(`Serveur météo lancé sur http://localhost:${PORT}`);
});