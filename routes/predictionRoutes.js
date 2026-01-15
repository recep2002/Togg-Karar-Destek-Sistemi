const express = require('express');
const router = express.Router();
const PredictionController = require('../controllers/PredictionController');

// Tahminleme API'si
router.get('/api/predictions', PredictionController.getPrediction);

module.exports = router;
