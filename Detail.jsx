import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import piknikImg from '../assets/piknik.png';
import arastaImg from '../assets/arasta.png';
import calfImg from '../assets/calf.png';
import lavImg from '../assets/lav.png'; 
import tikmulImg from '../assets/tikmul.png';
import bangjoImg from '../assets/bangjo.png';

const Detail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [komentarBaru, setKomentarBaru] = useState("");
  const [listUlasanDB, setListUlasanDB] = useState([]);

  const usernameAktif = localStorage.getItem('username');

  const cafesData = [
    { id: 1, name: "Piknik Coffee Eatery", location: "Purbalingga", rating: 4.6, reviewsCount: 1, image: piknikImg, about: "Cafe populer di Purbalingga yang menawarkan suasana nyaman untuk nongkrong, bekerja, atau berbuka puasa.", facilities: ["Wi-Fi", "Smoking area only", "Mushola"], address: "Jl. Letkol Isdiman No.63, Purbalingga Wetan", time: "09.00 - 23.00 WIB", phone: "+62 877-7861-3666" },
    { id: 2, name: "Titik Mula Coffee & Eats", location: "Purbalingga", rating: 4.4, reviewsCount: 929, image: tikmulImg, about: "Tempat nongkrong estetik di Purbalingga dengan konsep industrial.", facilities: ["Indoor AC", "Outdoor Area", "Stopkontak"], address: "Purbalingga Kidul, Kec. Purbalingga", time: "10.00 - 22.00 WIB", phone: "+62 812-3456-7890" },
    { id: 3, name: "Bangjo Space & Kitchen", location: "Purbalingga", rating: 4.4, reviewsCount: "1,1rb", image: bangjoImg, about: "Space luas dengan pilihan makanan berat yang beragam.", facilities: ["Parkir Luas", "Live Music", "Meeting Room"], address: "Jl. Letnan Jenderal S. Parman", time: "08.00 - 23.00 WIB", phone: "+62 813-9876-5432" },
    { id: 4, name: "Arasta Alpha", location: "Purwokerto", rating: 4.8, reviewsCount: "3,4rb", image: arastaImg, about: "Coffeeshop modern di Purwokerto dengan pelayanan bintang lima.", facilities: ["Specialty Coffee", "Full AC", "Barista Friendly"], address: "Jl. Prof. Dr. Suharso, Purwokerto", time: "07.00 - 23.00 WIB", phone: "+62 811-2222-3333" },
    { id: 5, name: "Lav Cafe Purwokerto", location: "Purwokerto", rating: 4.8, reviewsCount: "1,2rb", image: lavImg, about: "Cafe dengan view kota Purwokerto yang cantik.", facilities: ["Rooftop", "Instagrammable", "VIP Room"], address: "Kec. Purwokerto Utara", time: "11.00 - 00.00 WIB", phone: "+62 857-4444-5555" },
    { id: 6, name: "Kopi Calf Signature", location: "Purwokerto", rating: 4.7, reviewsCount: "1,1rb", image: calfImg, about: "Spesialis kopi susu kekinian dengan tekstur creamy.", facilities: ["Takeaway Ready", "Minimalist Design", "Fast WiFi"], address: "Jl. HR Bunyamin, Purwokerto", time: "09.00 - 22.00 WIB", phone: "+62 899-8888-9999" }
  ];

  const cafe = cafesData.find(c => c.id === parseInt(id));

  useEffect(() => {
    if (cafe) {
      fetchUlasan();
    }
  }, [id]);

  const fetchUlasan = () => {
    fetch('http://localhost:5000/api/ulasan')
      .then(res => res.json())
      .then(data => {
        const ulasanCafeIni = data.filter(u => u.nama_cafe === cafe.name); 
        setListUlasanDB(ulasanCafeIni);
      })
      .catch(err => console.error("Gagal ambil ulasan:", err));
  };

  // 4. Fungsi Kirim Ulasan
  const handleKirimUlasan = async (e) => {
    e.preventDefault();
    if (!komentarBaru) return alert("Komentarnya jangan kosong dong!");

    try {
      const response = await fetch('http://localhost:5000/api/ulasan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cafe_id: id, 
          nama_user: usernameAktif, 
          komentar: komentarBaru
        })
      });
      
      const data = await response.json();
      if (data.status === "sukses") {
        alert(data.pesan);
        setKomentarBaru("");
        fetchUlasan(); 
      }
    } catch (error) {
      console.error("Gagal ngirim:", error);
    }
  };

  if (!cafe) {
    return <div className="container py-5 mt-5"><h2>Cafe tidak ditemukan!</h2></div>;
  }

  return (
    <div className="detail-page" style={{ paddingTop: '70px' }}>
      <div className="position-relative">
        <img src={cafe.image} alt={cafe.name} className="w-100" style={{ height: '400px', objectFit: 'cover' }} />
        <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.4), transparent)' }}></div>
        
        <div className="container position-absolute bottom-0 start-50 translate-middle-x pb-4 text-white">
          <button onClick={() => navigate(-1)} className="btn btn-link text-white text-decoration-none mb-2 p-0">
            <i className="bi bi-arrow-left"></i> Kembali
          </button>
          <h1 className="fw-bold fst-italic">{cafe.name}</h1>
          <div className="d-flex align-items-center">
             <div className="text-warning me-2">
               {[...Array(5)].map((_, i) => <i key={i} className="bi bi-star-fill me-1"></i>)}
             </div>
             <span className="badge bg-white text-dark me-2">{cafe.rating}</span>
             <span>{listUlasanDB.length} Ulasan</span>
          </div>
        </div>
      </div>

      <div className="container py-5">
        <div className="row">
          <div className="col-md-8">
            <section className="mb-5">
              <h4 className="fw-bold fst-italic mb-3 border-bottom pb-2" style={{width: 'fit-content'}}>Tentang</h4>
              <p className="text-muted" style={{ lineHeight: '1.8' }}>{cafe.about}</p>
            </section>

            <section className="mb-5">
              <h4 className="fw-bold fst-italic mb-3">Fasilitas</h4>
              <div className="row">
                {cafe.facilities.map((f, i) => (
                  <div key={i} className="col-6 mb-2">
                    <i className="bi bi-check-circle text-success me-2"></i> {f}
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-5">
              {usernameAktif ? (
                <div className="card border-0 shadow-sm p-4 rounded-4 mb-4" style={{backgroundColor: '#f8f9fa'}}>
                  <h5 className="fw-bold mb-3">Berikan Ulasanmu</h5>
                  <form onSubmit={handleKirimUlasan}>
                    <p className="mb-2 small">Login sebagai: <strong>{usernameAktif}</strong></p>
                    <textarea 
                      className="form-control mb-3 border-0 shadow-sm"
                      rows="3" 
                      placeholder="Tulis ulasanmu di sini..."
                      value={komentarBaru}
                      onChange={(e) => setKomentarBaru(e.target.value)}
                    ></textarea>
                    <button type="submit" className="btn text-white fw-bold" style={{backgroundColor: '#8B5E3C'}}>Kirim Ulasan</button>
                  </form>
                </div>
              ) : (
                <div className="bg-light p-4 text-center rounded-4 mb-4 border">
                   <p className="mb-2">Ingin memberikan ulasan?</p>
                   <Link to="/masuk" className="btn btn-outline-dark btn-sm fw-bold">Masuk Sekarang</Link>
                </div>
              )}

              <h4 className="fw-bold fst-italic mb-4">Semua Ulasan ({listUlasanDB.length})</h4>
              
              {listUlasanDB.length > 0 ? (
                listUlasanDB.map((u, index) => (
                  <div key={index} className="card border-0 shadow-sm p-4 rounded-4 mb-3">
                    <div className="d-flex justify-content-between">
                      <div className="d-flex align-items-center">
                        <div className="rounded-circle bg-secondary text-white d-flex align-items-center justify-content-center me-3" style={{width:'45px', height:'45px', fontWeight:'bold'}}>
                          {u.nama_user.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h6 className="fw-bold mb-0">{u.nama_user}</h6>
                          <small className="text-muted">Pengunjung</small>
                        </div>
                      </div>
                      <div className="text-warning small">
                        {[...Array(5)].map((_, i) => <i key={i} className="bi bi-star-fill"></i>)}
                      </div>
                    </div>
                    <p className="mt-3 mb-0" style={{fontStyle: 'italic'}}>"{u.komentar}"</p>
                  </div>
                ))
              ) : (
                <p className="text-muted text-center">Belum ada ulasan untuk cafe ini. Jadi yang pertama!</p>
              )}
            </section>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-sm p-4 rounded-4 sticky-top" style={{top: '90px'}}>
              <h5 className="fw-bold fst-italic mb-4">Informasi Kontak</h5>
              <div className="mb-3 d-flex align-items-start">
                <i className="bi bi-geo-alt me-3 text-brown"></i>
                <span className="small">{cafe.address}</span>
              </div>
              <div className="mb-3 d-flex align-items-center">
                <i className="bi bi-clock me-3 text-brown"></i>
                <span className="small">{cafe.time}</span>
              </div>
              <div className="d-flex align-items-center">
                <i className="bi bi-telephone me-3 text-brown"></i>
                <span className="small">{cafe.phone}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Detail;