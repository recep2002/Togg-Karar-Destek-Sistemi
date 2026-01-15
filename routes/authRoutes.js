const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/AuthController');

// Giriş işlemi
router.post('/login', AuthController.login);

// Çıkış işlemi
router.get('/logout', AuthController.logout);

module.exports = router;
