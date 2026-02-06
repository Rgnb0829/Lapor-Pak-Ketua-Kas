# Lapor Pak Ketua

Aplikasi web full-stack untuk mengelola kas dan keuangan dengan sistem pencatatan yang akuntabel.

## Teknologi

### Backend
- Node.js + Express
- SQLite Database
- RESTful API

### Frontend
- Vite + React
- Chart.js untuk visualisasi
- Axios untuk API calls
- CSS modern dengan design system

## Cara Menjalankan

### 1. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 2. Jalankan Aplikasi

**Backend Server (Terminal 1):**
```bash
cd backend
npm start
```
Server akan berjalan di http://localhost:3000

**Frontend Development Server (Terminal 2):**
```bash
cd frontend
npm run dev
```
Aplikasi akan berjalan di http://localhost:5173

### 3. Akses Aplikasi

Buka browser dan kunjungi: http://localhost:5173

## Fitur

✅ **Dashboard** - Ringkasan keuangan dengan grafik trend  
✅ **Manajemen Transaksi** - Tambah, edit, hapus transaksi  
✅ **Kategori** - Kelola kategori pendapatan dan pengeluaran  
✅ **Laporan** - Visualisasi data dengan chart dan export CSV  
✅ **Responsive Design** - Optimal di desktop, tablet, dan mobile  

## API Endpoints

### Transactions
- `GET /api/transactions` - Get all transactions
- `GET /api/transactions/:id` - Get transaction by ID
- `POST /api/transactions` - Create transaction
- `PUT /api/transactions/:id` - Update transaction
- `DELETE /api/transactions/:id` - Delete transaction
- `GET /api/transactions/stats` - Get statistics

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get category by ID
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

## Database

Database SQLite akan dibuat otomatis di `backend/database.sqlite` saat pertama kali menjalankan server.

Default kategori akan di-seed secara otomatis.

## Build untuk Production

```bash
cd frontend
npm run build
```

Hasil build akan ada di folder `frontend/dist`
