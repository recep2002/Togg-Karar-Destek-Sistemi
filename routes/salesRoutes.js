const express = require('express');
const router = express.Router();
const SalesController = require('../controllers/SalesController');

// Tüm satış verilerini getir
router.get('/api/satislar', SalesController.getAllSales);

// Belirli yıla ait satış verilerini getir
router.get('/api/satislar/:yil', SalesController.getSalesByYear);

module.exports = router;
