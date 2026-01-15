const express = require('express');
const router = express.Router();
const ChargingController = require('../controllers/ChargingController');

// Şarj istasyonu verilerini getir
router.get('/api/chart-data', ChargingController.getChargingData);

module.exports = router;
