const express = require('express');
const router = express.Router();
const DemandController = require('../controllers/DemandController');

// Yıla göre talepleri getir
router.get('/api/talepler/:yil', DemandController.getDemandsByYear);

// İle göre tüm yılların verilerini getir
router.get('/api/talepler/il/:ilAdi/tumYillar', DemandController.getDemandsByCityAllYears);

module.exports = router;
