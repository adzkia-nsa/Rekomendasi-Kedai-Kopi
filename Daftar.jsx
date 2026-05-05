import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Daftar = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password })
      });

      const data = await response.json();

      if (data.status === "sukses") {
        alert(data.pesan);
        // Kalau sukses daftar, arahkan pengunjung ke halaman Masuk
        navigate('/masuk');
      } else {
        alert(data.pesan);
      }
    } catch (error) {
      console.error("Gagal daftar:", error);
      alert("Waduh, gagal terhubung ke server.");
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center" 
         style={{ minHeight: '80vh', backgroundColor: '#E5E5E5', paddingTop: '100px', paddingBottom: '100px' }}>
      
      <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5" style={{ maxWidth: '450px', width: '90%' }}>
        <div className="text-center mb-4">
          <h2 className="fw-bold fst-italic mb-1">Daftar Akun</h2>
          <p className="text-muted small">Buat akun agar bisa memberi ulasan</p>
        </div>

        <form onSubmit={handleRegister}>
          <div className="mb-3">
            <label className="form-label fw-bold small">Nama Pengguna</label>
            <input 
              type="text" 
              className="form-control py-2 px-3 rounded-3 border-0 shadow-sm" 
              placeholder="Misal: Budi" 
              style={{ backgroundColor: '#F0F0F0' }}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold small">Email</label>
            <input 
              type="email" 
              className="form-control py-2 px-3 rounded-3 border-0 shadow-sm" 
              placeholder="contoh@gmail.com" 
              style={{ backgroundColor: '#F0F0F0' }}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button 
            type="submit" 
            className="btn w-100 py-2 fw-bold text-white rounded-3 shadow-sm mb-3" 
            style={{ backgroundColor: '#8B5E3C', border: 'none' }}
          >
            Daftar Sekarang
          </button>
          
          <div className="text-center small">
             Sudah punya akun? <Link to="/masuk" className="text-decoration-none" style={{color: '#8B5E3C', fontWeight: 'bold'}}>Masuk di sini</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Daftar;