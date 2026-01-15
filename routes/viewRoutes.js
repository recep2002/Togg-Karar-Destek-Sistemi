const express = require('express');
const router = express.Router();
const path = require('path');
const { requireAuth } = require('../middlewares/authMiddleware');

// Giriş sayfası
router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public', 'index.html'));
});

// Dashboard sayfası (giriş kontrolü ile)
router.get('/dashboard', requireAuth, (req, res) => {
    res.sendFile(path.join(__dirname, '../public', 'dashboard.html'));
});

module.exports = router;
