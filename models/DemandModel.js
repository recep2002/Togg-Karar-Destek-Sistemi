const db = require('../config/db');

class DemandModel {
    // Belirli bir yıla ait talepleri getir
    static async getDemandsByYear(year) {
        try {
            const query = 'SELECT il_adi, talep_sayisi FROM talepler WHERE yil_id = ?';
            const [results] = await db.query(query, [year]);
            return results;
        } catch (error) {
            throw error;
        }
    }

    // Belirli bir ile ait tüm yılların verilerini getir
    static async getDemandsByCityAllYears(cityName) {
        try {
            const query = 'SELECT il_adi, yil_id, talep_sayisi FROM talepler WHERE il_adi = ? ORDER BY yil_id';
            const [results] = await db.query(query, [cityName]);
            return results;
        } catch (error) {
            throw error;
        }
    }
}

module.exports = DemandModel;
