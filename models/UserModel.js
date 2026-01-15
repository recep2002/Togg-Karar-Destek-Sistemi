const db = require('../config/db');

class UserModel {
    // Kullanıcı adı ve şifre ile kullanıcı bul
    static async findByCredentials(username, password) {
        try {
            const query = 'SELECT * FROM kullanicilar WHERE kullanici_adi = ? AND kullanici_parolasi = ?';
            const [results] = await db.query(query, [username, password]);
            
            if (results.length > 0) {
                return results[0];
            }
            return null;
        } catch (error) {
            throw error;
        }
    }
}

module.exports = UserModel;
