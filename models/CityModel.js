const db = require('../config/db');

class CityModel {
    // En fazla satış yapan illeri getir
    static async getTopCitiesBySales(limit = 6) {
        try {
            const query = 'SELECT il_adi, satis_sayisi FROM iller ORDER BY satis_sayisi DESC LIMIT ?';
            const [results] = await db.query(query, [limit]);
            return results;
        } catch (error) {
            throw error;
        }
    }

    // ID'ye göre il bilgisi getir (tahminleme için)
    static async getCityById(cityId) {
        try {
            const query = 'SELECT il_adi, satis_sayisi FROM iller WHERE il_id = ?';
            const [results] = await db.query(query, [cityId]);
            
            if (results.length > 0) {
                return results[0];
            }
            return null;
        } catch (error) {
            throw error;
        }
    }
}

module.exports = CityModel;
