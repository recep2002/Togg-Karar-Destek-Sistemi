const DemandModel = require('../models/DemandModel');

class DemandController {
    // Yıla göre talepleri getir
    static async getDemandsByYear(req, res) {
        try {
            const yil = req.params.yil;
            const results = await DemandModel.getDemandsByYear(yil);
            res.json(results);
        } catch (error) {
            console.error('Veritabanı sorgu hatası:', error);
            res.status(500).json({ error: 'Veritabanı hatası' });
        }
    }

    // İle göre tüm yılların verilerini getir
    static async getDemandsByCityAllYears(req, res) {
        try {
            const ilAdi = req.params.ilAdi;
            const results = await DemandModel.getDemandsByCityAllYears(ilAdi);
            res.json(results);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = DemandController;
