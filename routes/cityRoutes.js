const express = require('express');
const router = express.Router();
const CityController = require('../controllers/CityController');

// En fazla satış yapan illeri getir
router.get('/api/iller-en-fazla-satis', CityController.getTopCitiesBySales);

module.exports = router;
