const db = require('../config/db');

class SalesModel {
    // Tüm satış verilerini al (aylara göre sıralı)
    static async getAllSales() {
        try {
            const query = 'SELECT ay_id, satis_miktari FROM satislar ORDER BY FIELD(ay_id, "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık")';
            const [results] = await db.query(query);
            return results;
        } catch (error) {
            throw error;
        }
    }

    // Belirli bir yıla ait satış verilerini al
    static async getSalesByYear(year) {
        try {
            const query = 'SELECT ay_id, satis_miktari FROM satislar WHERE yil_id = ? ORDER BY ay_id';
            const [results] = await db.query(query, [year]);
            return results;
        } catch (error) {
            throw error;
        }
    }
}

module.exports = SalesModel;
