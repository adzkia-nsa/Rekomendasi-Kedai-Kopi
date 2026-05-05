import React from "react";
import Hero from "./Hero";
import { Link } from "react-router-dom"; 
import piknikImg from "../assets/piknik.png";
import arastaImg from "../assets/arasta.png";
import heroImg from "../assets/hero.jpg";

const Beranda = () => {
  const cafes = [
    {
      id: 1,
      name: "Piknik Coffee Eatery",
      location: "Purbalingga",
      rating: 4.6,
      reviews: 456,
      image: piknikImg,
    },
    {
      id: 2,
      name: "Arasta Alpha",
      location: "Purwokerto",
      rating: 4.8,
      reviews: "3,4rb", 
      image: arastaImg,
    },
  ];

  return (
    <main>
      <Hero />

      <section className="container mt-5 pt-5 pb-5">
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <h2 className="fw-bold fst-italic display-6">Rating Tertinggi</h2>
            <p className="text-muted mb-0">Coffeeshop favorit pengunjung</p>
          </div>

          <Link to="/jelajah" className="btn btn-light rounded-pill px-4 shadow-sm border fw-bold text-muted text-decoration-none">
            Lihat Semua
          </Link>
        </div>

        <div className="row g-4">
          {cafes.map((cafe) => (
            <div className="col-md-6" key={cafe.id}>
              <Link to={`/detail/${cafe.id}`} className="text-decoration-none text-dark">
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden h-100 card-hover">
                  <div className="card-img-wrapper">
                    <img
                      src={cafe.image}
                      className="card-img-top p-3 rounded-5"
                      alt={cafe.name}
                      style={{ transition: '0.3s' }}
                    />
                  </div>
                  <div className="card-body px-4 pb-4">
                    <h4 className="card-title fw-bold mb-1">{cafe.name}</h4>
                    <p className="text-muted mb-2">
                      <i className="bi bi-geo-alt me-1"></i> {cafe.location}
                    </p>
                    <div className="d-flex align-items-center">
                      <div className="text-warning me-2">
                        {[...Array(5)].map((_, i) => (
                          <i key={i} className="bi bi-star-fill me-1"></i>
                        ))}
                      </div>
                      <span className="fw-bold me-2 text-dark">{cafe.rating}</span>
                      <span className="text-muted small">
                        ({cafe.reviews} Ulasan)
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section py-5 mt-5">
        <div className="container text-center py-5">
          <div className="row justify-content-center">
            <div className="col-md-8">
              <h2 className="display-5 fw-bold fst-italic text-white mb-3">
                Siap Menemukan Kopi Favoritmu?
              </h2>
              <p className="lead text-white opacity-75 mb-4">
                Jelajahi semua coffeeshop berdasarkan area,{" "}
                <br className="d-none d-md-block" /> rating, dan ulasan.
              </p>
              <Link to="/jelajah" className="btn btn-light-gray px-5 py-3 rounded-3 fw-bold shadow-sm">
                Mulai Jelajahi
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Beranda;