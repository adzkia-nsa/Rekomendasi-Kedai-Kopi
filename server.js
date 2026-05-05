const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json()); 

// KONEKSI DATABASE
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'kedaikopi' 
});

db.connect((err) => {
    if (err) throw err;
    console.log('Mantap! Berhasil konek ke database XAMPP');
});

// API UNTUK MENGAMBIL & MENGIRIM ULASAN
app.get('/api/ulasan', (req, res) => {
    const sql = `
        SELECT ulasan.komentar, ulasan.nama_user, cafe.nama AS nama_cafe 
        FROM ulasan 
        JOIN cafe ON ulasan.cafe_id = cafe.id
    `;
    
    db.query(sql, (err, result) => {
        if (err) res.status(500).json({ error: err.message });
        else res.json(result);
    });
});

app.post('/api/ulasan', (req, res) => {
    const { cafe_id, nama_user, komentar } = req.body;
    
    const sql = "INSERT INTO ulasan (cafe_id, nama_user, komentar) VALUES (?, ?, ?)";
    db.query(sql, [cafe_id, nama_user, komentar], (err, result) => {
        if (err) res.status(500).json({ error: err.message });
        else res.json({ status: "sukses", pesan: "Yey! Ulasan kamu berhasil dikirim!" });
    });
});

// API UNTUK KELOLA CAFE (CRUD ADMIN)
app.get('/api/cafe', (req, res) => {
    db.query("SELECT * FROM cafe", (err, result) => {
        if (err) res.status(500).json({ error: err.message });
        else res.json(result);
    });
});

app.post('/api/cafe', (req, res) => {
    const { nama } = req.body;
    db.query("INSERT INTO cafe (nama) VALUES (?)", [nama], (err, result) => {
        if (err) res.status(500).json({ error: err.message });
        else res.json({ status: "sukses", pesan: "Cafe berhasil ditambahkan!" });
    });
});

app.put('/api/cafe/:id', (req, res) => {
    const { nama } = req.body;
    const id = req.params.id;
    db.query("UPDATE cafe SET nama = ? WHERE id = ?", [nama, id], (err, result) => {
        if (err) res.status(500).json({ error: err.message });
        else res.json({ status: "sukses", pesan: "Cafe berhasil diupdate!" });
    });
});

app.delete('/api/cafe/:id', (req, res) => {
    const id = req.params.id;
    db.query("DELETE FROM cafe WHERE id = ?", [id], (err, result) => {
        if (err) res.status(500).json({ error: err.message });
        else res.json({ status: "sukses", pesan: "Cafe berhasil dihapus!" });
    });
});

// API UNTUK LOGIN USER
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    
    const sql = "SELECT * FROM user WHERE email = ? AND password = ?";
    db.query(sql, [email, password], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });

        if (result.length > 0) {
            res.json({
                status: "sukses",
                pesan: "Login berhasil!",
                user: {
                    id: result[0].id,
                    username: result[0].username,
                    role: result[0].role 
                }
            });
        } else {
            res.status(401).json({ status: "gagal", pesan: "Email atau Password salah!" });
        }
    });
});

// API UNTUK DAFTAR AKUN BARU (REGISTER)
app.post('/api/register', (req, res) => {
    const { username, email, password } = req.body;
    
    const sql = "INSERT INTO user (username, email, password, role) VALUES (?, ?, ?, 'user')";
    
    db.query(sql, [username, email, password], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ status: "gagal", pesan: "Gagal mendaftar. Mungkin email sudah dipakai." });
        }
        res.json({ status: "sukses", pesan: "Hore! Akun berhasil dibuat. Silakan login." });
    });
});

// JALANKAN SERVER
app.listen(5000, () => {
    console.log('Server Backend jalan di port 5000');
});