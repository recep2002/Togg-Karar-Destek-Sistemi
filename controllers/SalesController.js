const SalesModel = require('../models/SalesModel');

class SalesController {
    // Tüm satış verilerini getir
    static async getAllSales(req, res) {
        try {
            const results = await SalesModel.getAllSales();
            res.json(results); // Satış verilerini JSON formatında gönder
        } catch (error) {
            console.error('Veri çekme hatası:', error);
            res.status(500).send('Veritabanı hatası');
        }
    }

    // Belirli yıla ait satış verilerini getir
    static async getSalesByYear(req, res) {
        try {
            const yil = req.params.yil;
            const results = await SalesModel.getSalesByYear(yil);
            res.json(results);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = SalesController;
