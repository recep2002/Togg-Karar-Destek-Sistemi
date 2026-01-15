const CityModel = require('../models/CityModel');

class CityController {
    // En fazla satış yapan illeri getir
    static async getTopCitiesBySales(req, res) {
        try {
            const results = await CityModel.getTopCitiesBySales(6);
            res.json(results); // İlk 6 ilin satış verilerini JSON formatında gönder
        } catch (error) {
            console.error('Veri çekme hatası:', error);
            res.status(500).send('Veritabanı hatası');
        }
    }
}

module.exports = CityController;
