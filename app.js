const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const session = require('express-session');

// Import database configuration (connects on import)
require('./config/db');

// Import routes
const viewRoutes = require('./routes/viewRoutes');
const authRoutes = require('./routes/authRoutes');
const salesRoutes = require('./routes/salesRoutes');
const cityRoutes = require('./routes/cityRoutes');
const chargingRoutes = require('./routes/chargingRoutes');
const demandRoutes = require('./routes/demandRoutes');
const predictionRoutes = require('./routes/predictionRoutes');

const app = express();
const port = 3000;

// Middleware - Statik dosyaları public klasöründen sunma
app.use(express.static(path.join(__dirname, 'public')));

// Middleware - Body parser
app.use(bodyParser.urlencoded({ extended: true }));

// Middleware - Session
app.use(session({
    secret: 'your-secret-key', // Session şifresi
    resave: false,
    saveUninitialized: true
}));

// Route mounting - View routes (HTML pages)
app.use('/', viewRoutes);

// Route mounting - Authentication routes
app.use('/', authRoutes);

// Route mounting - API routes
app.use('/', salesRoutes);
app.use('/', cityRoutes);
app.use('/', chargingRoutes);
app.use('/', demandRoutes);
app.use('/', predictionRoutes);

// Start server
app.listen(port, () => {
    console.log(`Server çalışıyor: http://localhost:${port}`);
});