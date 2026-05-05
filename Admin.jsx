import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // PENTING: Tambahkan ini

export default function Admin() {
  const [daftarUlasan, setDaftarUlasan] = useState([]);
  const [daftarCafe, setDaftarCafe] = useState([]);
  const [namaCafeBaru, setNamaCafeBaru] = useState("");
  const [idEdit, setIdEdit] = useState(null);
  const navigate = useNavigate(); // PENTING: Definisikan fungsi navigate di sini

  // 1. Cek Role Admin dulu sebelum ambil data
  useEffect(() => {
    const role = localStorage.getItem('role');
    if (role !== 'admin') {
      alert("Hayo! Kamu bukan admin.");
      navigate('/masuk'); // Lempar ke halaman login jika bukan admin
    } else {
      // Jika admin, baru ambil data
      fetchUlasan();
      fetchCafe();
    }
  }, [navigate]);

  const fetchUlasan = () => {
    fetch('http://localhost:5000/api/ulasan')
      .then(res => res.json())
      .then(data => setDaftarUlasan(data))
      .catch(err => console.error("Gagal ambil ulasan:", err));
  };

  const fetchCafe = () => {
    fetch('http://localhost:5000/api/cafe')
      .then(res => res.json())
      .then(data => setDaftarCafe(data))
      .catch(err => console.error("Gagal ambil cafe:", err));
  };

  // --- FUNGSI UNTUK KELOLA CAFE ---

  const simpanCafe = async (e) => {
    e.preventDefault();
    if (!namaCafeBaru) return alert("Nama cafe tidak boleh kosong!");

    const url = idEdit 
      ? `http://localhost:5000/api/cafe/${idEdit}` 
      : 'http://localhost:5000/api/cafe';
      
    const method = idEdit ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nama: namaCafeBaru }) 
      });
      const data = await response.json();
      
      if (data.status === "sukses") {
        alert(data.pesan);
        setNamaCafeBaru("");
        setIdEdit(null);
        fetchCafe(); 
      }
    } catch (error) {
      console.error("Gagal menyimpan:", error);
    }
  };

  const klikEdit = (cafe) => {
    setNamaCafeBaru(cafe.nama);
    setIdEdit(cafe.id);
  };

  const hapusCafe = async (id) => {
    if (!window.confirm("Yakin ingin menghapus cafe ini?")) return;

    try {
      const response = await fetch(`http://localhost:5000/api/cafe/${id}`, {
        method: 'DELETE'
      });
      const data = await response.json();
      
      if (data.status === "sukses") {
        alert(data.pesan);
        fetchCafe(); 
      }
    } catch (error) {
      console.error("Gagal menghapus:", error);
    }
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'sans-serif' }}>
      <h2>Dashboard Admin ☕</h2>
      <hr />

      {/* BAGIAN 1: KELOLA CAFE */}
      <div style={{ marginBottom: '40px' }}>
        <h3>Kelola Data Cafe</h3>
        
        <form onSubmit={simpanCafe} style={{ marginBottom: '20px' }}>
          <input 
            type="text" 
            placeholder="Masukkan nama cafe..." 
            value={namaCafeBaru}
            onChange={(e) => setNamaCafeBaru(e.target.value)}
            style={{ padding: '8px', width: '250px', marginRight: '10px' }}
          />
          <button type="submit" style={{ padding: '8px 15px', cursor: 'pointer' }}>
            {idEdit ? "Simpan Perubahan" : "Tambah Cafe"}
          </button>
          {idEdit && (
            <button 
              type="button" 
              onClick={() => { setIdEdit(null); setNamaCafeBaru(""); }} 
              style={{ padding: '8px 15px', marginLeft: '5px', cursor: 'pointer' }}
            >
              Batal Edit
            </button>
          )}
        </form>

        <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ backgroundColor: '#e3f2fd', textAlign: 'left' }}>
            <tr>
              <th>ID</th>
              <th>Nama Cafe</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {daftarCafe.map((cafe) => (
              <tr key={cafe.id}>
                <td>{cafe.id}</td>
                <td>{cafe.nama}</td>
                <td>
                  <button onClick={() => klikEdit(cafe)} style={{ marginRight: '10px' }}>Edit</button>
                  <button onClick={() => hapusCafe(cafe.id)} style={{ color: 'red' }}>Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <hr />

      {/* BAGIAN 2: DAFTAR ULASAN (Hanya Baca) */}
      <div>
        <h3>Daftar Ulasan Masuk</h3>
        <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ backgroundColor: '#f4f4f4', textAlign: 'left' }}>
            <tr>
              <th>Nama Pengulas</th>
              <th>Nama Cafe</th>
              <th>Isi Ulasan</th>
            </tr>
          </thead>
          <tbody>
            {daftarUlasan.length > 0 ? (
              daftarUlasan.map((ulasan, index) => (
                <tr key={index}>
                  <td>{ulasan.nama_user}</td>
                  <td>{ulasan.nama_cafe}</td>
                  <td>{ulasan.komentar}</td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="3" style={{ textAlign: 'center' }}>Belum ada ulasan.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}