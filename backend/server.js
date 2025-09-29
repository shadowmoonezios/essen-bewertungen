const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Datenbankverbindung
mongoose.connect('mongodb://localhost:27017/essenbewertungen', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Datenbank verbunden'))
  .catch(err => console.log(err));

// Beispiel-Route
app.get('/', (req, res) => {
  res.send('Willkommen bei Essen Bewertungen API!');
});

app.listen(PORT, () => {
  console.log(`Server läuft auf Port ${PORT}`);
});