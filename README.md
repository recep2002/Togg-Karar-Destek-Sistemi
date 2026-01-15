# TOGG Charging Station Decision Support System

A professional MVC-based Node.js web application for analyzing electric vehicle sales data, demand forecasting, and charging station planning for Turkey's TOGG electric vehicles.

## 📋 Project Purpose

This Decision Support System provides:
- **Sales Analytics**: Interactive dashboards showing monthly and yearly sales trends
- **Demand Forecasting**: AI-powered predictions for future EV demand by city and month
- **Geographic Insights**: City-wise sales distribution and demand analysis across Turkey
- **Charging Infrastructure Planning**: Data visualization for optimal charging station placement
- **Business Intelligence**: Seasonal factor analysis and growth rate calculations

## 🏗️ Architecture

This project follows a **strict MVC (Model-View-Controller)** architecture pattern:

- **Models**: Handle database operations using raw SQL queries with Promises
- **Controllers**: Contain all business logic and data processing
- **Routes**: Define API endpoints and map them to controllers
- **Views**: Static HTML/CSS/JS files served from the `public/` folder
- **Config**: Database connection pool management
- **Middlewares**: Authentication and session management

## 📁 Folder Structure

```
recepkdsproje/
├── config/
│   └── db.js                       # Database connection pool (mysql2/promise)
│
├── models/                          # Data layer - Raw SQL query execution
│   ├── UserModel.js                # User authentication queries
│   ├── SalesModel.js               # Sales data queries
│   ├── CityModel.js                # City/location data queries
│   ├── ChargingModel.js            # Charging station data queries
│   └── DemandModel.js              # Demand/talepler data queries
│
├── controllers/                     # Business logic layer
│   ├── AuthController.js           # Login/logout + validation
│   ├── SalesController.js          # Sales data processing
│   ├── CityController.js           # City data processing
│   ├── ChargingController.js       # Charging station logic
│   ├── DemandController.js         # Demand analysis logic
│   └── PredictionController.js     # AI prediction algorithms
│
├── routes/                          # Route definitions
│   ├── authRoutes.js               # Authentication endpoints
│   ├── viewRoutes.js               # HTML page routes
│   ├── salesRoutes.js              # Sales API routes
│   ├── cityRoutes.js               # City API routes
│   ├── chargingRoutes.js           # Charging API routes
│   ├── demandRoutes.js             # Demand API routes
│   └── predictionRoutes.js         # Prediction API routes
│
├── middlewares/
│   └── authMiddleware.js           # Session authentication guard
│
├── public/                          # Frontend static files (unchanged)
│   ├── index.html                  # Login page
│   ├── dashboard.html              # Main dashboard
│   ├── analiz.html                 # Analytics page
│   ├── satis.html                  # Sales page
│   ├── istasyon.html               # Station planning page
│   ├── tahminleme.html             # Prediction page
│   ├── kullanici.html              # User management page
│   └── styles/                     # CSS files
│
├── app.js                           # Application entry point (config only)
├── package.json                     # Dependencies
└── togg (1).sql                     # Database schema & seed data
```

## 🗄️ Database Schema (ER Diagram)

```mermaid
erDiagram
    yil ||--o{ satislar : "has"
    yil ||--o{ talepler : "has"
    yil ||--o{ istasyon : "has"
    yil ||--o{ sarj : "has"
    
    aylar ||--o{ satislar : "categorizes"
    
    iller ||--o{ talepler : "receives"
    iller ||--o{ istasyon : "hosts"
    
    kullanicilar {
        int kullanici_id PK
        string kullanici_adi
        string kullanici_parolasi
    }
    
    iller {
        int il_id PK
        string il_adi UK
        string koordinatlar
        string nufus
        text bilgi
        int satis_sayisi
    }
    
    satislar {
        int satis_id PK
        int yil_id FK
        string ay_id FK
        int satis_miktari
    }
    
    talepler {
        int talep_id PK
        int yil_id FK
        string il_adi FK
        int talep_sayisi
    }
    
    istasyon {
        int istasyon_id PK
        int yil_id FK
        string il_adi FK
        int istasyon_miktari
    }
    
    sarj {
        int sarj_sayisi PK
        int yil_id FK
    }
    
    yil {
        int yil_id PK
    }
    
    aylar {
        string ay_id PK
        int ay_numarasi
    }
```

## 🎯 Business Rules Implementation

This application implements **2 mandatory business rules** as per assignment requirements:

### Business Rule 1: Authentication Data Validation
**Location**: `controllers/AuthController.js`

**Rule**: Before processing login requests, the system validates that username and password fields are not empty.

**Implementation**:
```javascript
if (!username || !password || username.trim() === '' || password.trim() === '') {
    return res.status(400).send('<h1>Hata: Kullanıcı adı ve şifre boş bırakılamaz!</h1>');
}
```

**Purpose**: Prevents unnecessary database queries and provides clear user feedback for empty form submissions.

---

### Business Rule 2: Seasonal Factor & Growth Rate Prediction Logic
**Location**: `controllers/PredictionController.js`

**Rule**: Calculate future sales predictions using:
- **Seasonal Factors**: Monthly variation coefficients (0.8-1.5) representing seasonal demand patterns
- **Growth Rates**: Year-specific growth factors (8% for 2025, 15% for 2026)
- **Progressive Multiplier**: Cumulative growth effect over prediction horizon

**Implementation**:
```javascript
// Seasonal factors (mevsimsel etkiler)
const monthlyFactors = {
    0: 0.8,  // Ocak (Winter low)
    1: 0.9,  // Şubat
    2: 1.1,  // Mart (Spring increase)
    3: 1.2,  // Nisan
    4: 1.3,  // Mayıs
    5: 1.4,  // Haziran (Summer peak)
    6: 1.5,  // Temmuz
    7: 1.4,  // Ağustos
    8: 1.2,  // Eylül (Fall decline)
    9: 1.1,  // Ekim
    10: 0.9, // Kasım
    11: 0.8  // Aralık (Winter low)
};

// Growth rate formulas
const baseGrowth2025 = 0.08;  // 8% base growth for 2025
const baseGrowth2026 = 0.15;  // 15% base growth for 2026

if (year === '2025') {
    prediction = currentSales * monthFactor * (1 + baseGrowth2025 * progressiveFactor);
} else {
    prediction = currentSales * monthFactor * 2.2 * (1 + baseGrowth2026 * progressiveFactor);
}
```

**Purpose**: Provides accurate 6-month sales forecasts considering both seasonal variations and market growth trends.

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server (v5.7 or higher)
- npm (Node Package Manager)

### Installation Steps

1. **Clone or download the project**
   ```bash
   cd c:\Users\ASUS\OneDrive\Masaüstü\recepkdsproje
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup database**
   - Open phpMyAdmin or MySQL Workbench
   - Create a new database named `togg`
   - Import the SQL file: `togg (1).sql`

4. **Configure database connection** (Optional)
   - Copy `.env.example` to `.env`
   - Update database credentials if needed
   - Default: `host: localhost, user: root, password: '', database: togg`

5. **Start the server**
   ```bash
   node app.js
   ```
   
   Or with nodemon for auto-restart:
   ```bash
   npm run dev
   ```

6. **Access the application**
   - Open browser and navigate to: `http://localhost:3000`
   - Default credentials: 
     - Username: `admin`
     - Password: `1234`

## 📊 API Endpoints

### Authentication
- `POST /login` - User login (validates credentials)
- `GET /logout` - User logout (destroys session)

### View Routes
- `GET /` - Login page
- `GET /dashboard` - Main dashboard (requires auth)

### Sales Data
- `GET /api/satislar` - Get all sales data
- `GET /api/satislar/:yil` - Get sales for specific year

### City Data
- `GET /api/iller-en-fazla-satis` - Get top 6 cities by sales

### Charging Stations
- `GET /api/chart-data` - Get charging station statistics

### Demand Analysis
- `GET /api/talepler/:yil` - Get demands for specific year
- `GET /api/talepler/il/:ilAdi/tumYillar` - Get all years' data for a city

### Predictions
- `GET /api/predictions?city={id}&month={num}&year={year}` - Get 6-month sales forecast

## 🛠️ Technologies Used

- **Backend Framework**: Express.js v4.21.2
- **Database**: MySQL v9.1.0
- **Database Driver**: mysql2 v3.12.0 (Promise-based)
- **Session Management**: express-session v1.18.1
- **Body Parsing**: body-parser v1.20.3
- **Frontend**: Vanilla HTML/CSS/JavaScript
- **Charts**: Chart.js v4.4.7, ApexCharts v4.3.0
- **Dev Tools**: nodemon v3.1.9

## 📝 Development Notes

- Database connection uses **connection pooling** for better performance
- All models return **Promises** to avoid callback hell
- Session-based authentication protects dashboard routes
- Frontend files remain **completely unchanged** from original implementation
- Business rules are implemented in controllers (as per MVC separation)

## 👨‍💻 Author

Developed as a university assignment for demonstrating MVC architecture refactoring skills.

## 📄 License

ISC
