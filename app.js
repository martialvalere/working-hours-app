const express = require('express');
const path = require('path');
const app = express();

// Middleware pour vérifier les horaires de travail
const workingHoursMiddleware = (req, res, next) => {
  const now = new Date();
  const day = now.getDay(); // 0 = Dimanche, 1 = Lundi, ..., 6 = Samedi
  const hour = now.getHours();

  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next(); // ok, on continue
  } else {
    res.send('<h1 style="text-align:center;margin-top:50px;">⛔ Sorry, we are only available from Monday to Friday between 9am and 5pm.</h1>');
  }
};

// Middleware pour les fichiers statiques (CSS)
app.use(express.static(path.join(__dirname, 'public')));

// Appliquer le middleware à toutes les routes
app.use(workingHoursMiddleware);

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'home.html'));
});

app.get('/services', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'services.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});

// Gestion des routes 404
app.use((req, res) => {
  res.status(404).send('<h1 style="text-align:center;margin-top:50px;">❌ Page not found</h1>');
});

// Gestion des erreurs
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('<h1 style="text-align:center;margin-top:50px;">❌ Something went wrong!</h1>');
});

// Lancer le serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
}).on('error', (err) => {
  console.error('❌ Error starting server:', err);
});
