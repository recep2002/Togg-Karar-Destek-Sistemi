const UserModel = require('../models/UserModel');

class AuthController {
    // Giriş işlemi - Business Rule 1: Kullanıcı adı ve şifre boş olmamalı
    static async login(req, res) {
        try {
            const { username, password } = req.body;

            // Business Rule 1: Data Validation
            if (!username || !password || username.trim() === '' || password.trim() === '') {
                return res.status(400).send('<h1>Hata: Kullanıcı adı ve şifre boş bırakılamaz!</h1>');
            }

            // Veritabanında kullanıcı doğrulama
            const user = await UserModel.findByCredentials(username, password);

            if (user) {
                req.session.loggedIn = true; // Oturumu başlat
                return res.redirect('/dashboard'); // Başarılı giriş sonrası yönlendirme
            } else {
                return res.send('<h1>Giriş başarısız! Kullanıcı adı veya şifre yanlış.</h1>');
            }
        } catch (error) {
            console.error('Sorgu hatası:', error);
            return res.status(500).send('Bir hata oluştu, lütfen tekrar deneyin.');
        }
    }

    // Çıkış işlemi
    static logout(req, res) {
        req.session.destroy((err) => {
            if (err) {
                return res.send('Çıkış yapılırken bir hata oluştu.');
            }
            res.redirect('/');
        });
    }
}

module.exports = AuthController;
