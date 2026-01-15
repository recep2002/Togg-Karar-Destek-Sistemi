const CityModel = require('../models/CityModel');

class PredictionController {
    // Tahminleme API'si - Business Rule 2: Mevsimsel Faktör ve Büyüme Oranı Mantığı
    static async getPrediction(req, res) {
        try {
            const { city, month, year } = req.query;
            
            // Şehir verilerini al
            const cityData = await CityModel.getCityById(city);

            if (!cityData) {
                return res.status(404).json({ error: 'Veri bulunamadı' });
            }

            const currentSales = cityData.satis_sayisi;
            const monthIndex = parseInt(month) - 1;
            const monthLabels = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 
                               'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];

            // Business Rule 2: Ay bazlı etki faktörleri (mevsimsel etkiler)
            const monthlyFactors = {
                0: 0.8,  // Ocak
                1: 0.9,  // Şubat
                2: 1.1,  // Mart
                3: 1.2,  // Nisan
                4: 1.3,  // Mayıs
                5: 1.4,  // Haziran
                6: 1.5,  // Temmuz
                7: 1.4,  // Ağustos
                8: 1.2,  // Eylül
                9: 1.1,  // Ekim
                10: 0.9, // Kasım
                11: 0.8  // Aralık
            };
            
            const predictions = [];
            const labels = [];

            // Business Rule 2: Yıla göre farklı büyüme oranları
            const baseGrowth2025 = 0.08; // 2025 için temel büyüme oranı
            const baseGrowth2026 = 0.15; // 2026 için temel büyüme oranı
            
            // 6 aylık tahmin oluştur
            for (let i = 0; i < 6; i++) {
                const monthIdx = (monthIndex + i) % 12;
                labels.push(`${monthLabels[monthIdx]} ${year}`);
                
                // Business Rule 2: Tahmin formülü (orijinal mantığı koruyarak)
                let prediction;
                const monthFactor = monthlyFactors[monthIdx];
                const progressiveFactor = 1 + (i * 0.1); // Her ay için artan etki

                if (year === '2025') {
                    prediction = currentSales * 
                               monthFactor * 
                               (1 + baseGrowth2025 * progressiveFactor);
                } else {
                    prediction = currentSales * 
                               monthFactor * 
                               2.2 * // 2026 baz çarpanı
                               (1 + baseGrowth2026 * progressiveFactor);
                }
                
                predictions.push(Math.round(prediction));
            }

            res.json({
                labels,
                predictions,
                cityName: cityData.il_adi,
                year: year,
                startMonth: monthLabels[monthIndex]
            });
        } catch (error) {
            console.error('Veri çekme hatası:', error);
            return res.status(500).json({ error: 'Veritabanı hatası' });
        }
    }
}

module.exports = PredictionController;
