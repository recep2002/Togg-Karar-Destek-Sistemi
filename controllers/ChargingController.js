const ChargingModel = require("../models/ChargingModel");

class ChargingController {
  // Şarj istasyonu verilerini getir
  static async getChargingData(req, res) {
    try {
      const results = await ChargingModel.getChargingData();
      res.json(results);
    } catch (error) {
      console.error("Veri çekme hatası:", error);
      res.status(500).send("Veritabanı hatası");
    }
  }
}

module.exports = ChargingController;
