const mysql = require('mysql2/promise');

// Veritabanı bağlantı havuzu oluştur (connection pool)
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'togg',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Bağlantıyı test et
pool.getConnection()
    .then(connection => {
        console.log('Veritabanına başarıyla bağlanıldı!');
        connection.release();
    })
    .catch(err => {
        console.error('Veritabanı bağlantı hatası:', err);
        process.exit(1);
    });

module.exports = pool;
