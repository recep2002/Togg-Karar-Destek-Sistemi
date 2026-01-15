const db = require('../config/db');

class ChargingModel {
    // Şarj istasyonu verilerini al
    static async getChargingData() {
        try {
            const query = 'SELECT yil_id, sarj_sayisi FROM şarj';
            const [results] = await db.query(query);
            return results;
        } catch (error) {
            throw error;
        }
    }
}

module.exports = ChargingModel;
