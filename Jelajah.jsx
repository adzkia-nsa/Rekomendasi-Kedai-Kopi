import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom'; // Tambah useLocation
import piknikImg from '../assets/piknik.png';
import arastaImg from '../assets/arasta.png';
import calfImg from '../assets/calf.png';
import lavImg from '../assets/lav.png';
import tikmulImg from '../assets/tikmul.png';
import bangjoImg from '../assets/bangjo.png';

const Jelajah = () => {
  const location = useLocation(); // Hook buat pantau URL

  const allCafes = [
    { id: 1, name: "Piknik Coffee Eatery", area: "Purbalingga", rating: 4.6, reviews: "456", img: piknikImg },
    { id: 2, name: "Titik Mula Coffee & Eats", area: "Purbalingga", rating: 4.4, reviews: "929", img: tikmulImg },
    { id: 3, name: "Bangjo Space & Kitchen", area: "Purbalingga", rating: 4.4, reviews: "1,1rb", img: bangjoImg },
    { id: 4, name: "Arasta Alpha", area: "Purwokerto", rating: 4.8, reviews: "3,4rb", img: arastaImg },
    { id: 5, name: "Lav Cafe Purwokerto", area: "Purwokerto", rating: 4.8, reviews: "1,2rb", img: lavImg }, 
    { id: 6, name: "Kopi Calf Signature", area: "Purwokerto", rating: 4.7, reviews: "1,1rb", img: calfImg },
  ];

  const [filterArea, setFilterArea] = useState("Semua Area");
  const [searchTerm, setSearchTerm] = useState("");

  // Logic nangkep search dari Navbar lewat URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const query = params.get('search');
    if (query) {
      setSearchTerm(query);
    }
  }, [location]);

  const filteredCafes = allCafes.filter((cafe) => {
    const matchArea = filterArea === "Semua Area" || cafe.area === filterArea;
    const matchSearch = cafe.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchArea && matchSearch;
  });

  return (
    <div className="jelajah-page" style={{ paddingTop: '70px' }}>
      <section className="bg-brown-header text-white py-5">
        <div className="container py-4">
          <h1 className="fw-bold fst-italic display-5">Jelajahi Coffeeshop</h1>
          <p className="opacity-75">Temukan {filteredCafes.length} coffeeshop terbaik</p>
          
          <div className="mt-4 position-relative" style={{ maxWidth: '500px' }}>
            <span className="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted">
              <i className="bi bi-search"></i>
            </span>
            <input 
              type="text" 
              className="form-control py-3 ps-5 rounded-3 border-0 shadow-sm" 
              placeholder="Cari nama coffeeshop..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="d-flex gap-2 mb-4 overflow-auto pb-2">
          {["Semua Area", "Purbalingga", "Purwokerto"].map((area) => (
            <button 
              key={area}
              onClick={() => setFilterArea(area)}
              className={`btn rounded-pill px-4 text-nowrap ${filterArea === area ? "btn-brown" : "btn-light-gray text-muted border"}`}
            >
              {area}
            </button>
          ))}
        </div>

        {filteredCafes.length === 0 ? (
          <div className="text-center py-5">
            <i className="bi bi-emoji-frown display-1 text-muted"></i>
            <p className="mt-3 text-muted">Yah, coffeeshop "{searchTerm}" nggak ketemu nih...</p>
            <button className="btn btn-link text-brown fw-bold" onClick={() => setSearchTerm("")}>Hapus pencarian</button>
          </div>
        ) : (
          <>
            <p className="text-muted mb-4 small">Menampilkan {filteredCafes.length} coffeeshop</p>
            <div className="row g-4">
              {filteredCafes.map((cafe) => (
                <div className="col-md-4" key={cafe.id}>
                  <Link to={`/detail/${cafe.id}`} className="text-decoration-none">
                    <div className="card border-0 shadow-sm rounded-4 overflow-hidden h-100 card-hover text-dark">
                       <div className="p-3">
                         <img src={cafe.img} className="card-img-top rounded-4" alt={cafe.name} style={{ height: '220px', objectFit: 'cover' }} />
                       </div>
                       <div className="card-body px-4 pt-0">
                          <h5 className="fw-bold mb-1">{cafe.name}</h5>
                          <p className="text-muted small mb-2"><i className="bi bi-geo-alt"></i> {cafe.area}</p>
                          <div className="d-flex align-items-center small">
                             <div className="text-warning me-2">
                               {[...Array(5)].map((_, i) => <i key={i} className="bi bi-star-fill me-1"></i>)}
                               <span className="text-dark fw-bold ms-1">{cafe.rating}</span>
                             </div>
                             <span className="text-muted ms-auto">{cafe.reviews} Ulasan</span>
                          </div>
                       </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
};

export default Jelajah;