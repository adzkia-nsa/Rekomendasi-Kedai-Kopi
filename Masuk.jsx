import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; // PENTING: Tambahkan Link di sini

const Masuk = () => {
  // 1. Siapkan state untuk menampung input dari user
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // 2. Fungsi untuk menangani saat tombol Masuk diklik
  const handleLogin = async (e) => {
    e.preventDefault(); // Mencegah halaman refresh otomatis

    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (data.status === "sukses") {
        alert(data.pesan);

        // SIMPAN DATA KE BROWSER (PENTING!)
        // Simpan username agar di halaman Detail.jsx bisa tahu siapa yang memberi ulasan
        localStorage.setItem('username', data.user.username);
        // Simpan role untuk membedakan Admin dan User biasa
        localStorage.setItem('role', data.user.role);

        // Jika dia admin, arahkan ke dashboard admin, jika user biasa ke beranda
        if (data.user.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      } else {
        // Tampilkan pesan error jika email/password salah
        alert(data.pesan);
      }
    } catch (error) {
      console.error("Gagal terhubung ke server:", error);
      alert("Waduh, server backend-nya belum dinyalain mungkin?");
    }
  };

  return (
    <div className="login-page d-flex align-items-center justify-content-center" 
         style={{ minHeight: '80vh', backgroundColor: '#E5E5E5', paddingTop: '100px', paddingBottom: '100px' }}>
      
      <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5" style={{ maxWidth: '450px', width: '90%' }}>
        <div className="text-center mb-4">
          <span style={{ fontSize: '2.5rem' }}>☕</span>
          <h2 className="fw-bold fst-italic mt-2 mb-1">Masuk</h2>
          <p className="text-muted small">Masuk untuk memberikan ulasan</p>
        </div>

        {/* 3. Tambahkan onSubmit pada form */}
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label fw-bold small">Email</label>
            <input 
              type="email" 
              className="form-control py-2 px-3 rounded-3 border-0 shadow-sm" 
              placeholder="contoh@gmail.com" 
              style={{ backgroundColor: '#F0F0F0' }}
              value={email}
              onChange={(e) => setEmail(e.target.value)} // Update state email
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-bold small">Password</label>
            <input 
              type="password" 
              className="form-control py-2 px-3 rounded-3 border-0 shadow-sm" 
              placeholder="Minimal 6 karakter" 
              style={{ backgroundColor: '#F0F0F0' }}
              value={password}
              onChange={(e) => setPassword(e.target.value)} // Update state password
              required
            />
          </div>

          <button 
            type="submit" 
            className="btn w-100 py-2 fw-bold text-white rounded-3 shadow-sm mb-3" 
            style={{ backgroundColor: '#8B5E3C', border: 'none' }}
          >
            Masuk
          </button>

          {/* === INI BAGIAN TOMBOL DAFTAR YANG BARU DITAMBAHKAN === */}
          <div className="text-center small">
             Belum punya akun? <Link to="/daftar" className="text-decoration-none" style={{color: '#8B5E3C', fontWeight: 'bold'}}>Daftar di sini</Link>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Masuk;