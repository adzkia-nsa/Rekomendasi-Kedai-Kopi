import React from "react";
import { Link } from "react-router-dom"; 

const Hero = () => {
  return (
    <section className="hero-section text-white d-flex align-items-center justify-content-center text-center">
      <div className="hero-overlay"></div>

      <div className="container position-relative z-index-1">
        <h1 className="display-4 fw-bold fst-italic">
          Temukan Coffeeshop Terbaik <br /> Di Kotamu
        </h1>
        <p className="lead my-4 opacity-75">
          Rekomendasi terpercaya dari komunitas lokal. Jelajahi deretan{" "}
          <br className="d-none d-md-block" /> kedai kopi pilihan.
        </p>

        <Link
          to="/jelajah"
          className="btn btn-hero mt-2 px-5 py-2 rounded-pill shadow-sm"
        >
          <i className="bi bi-search me-2"></i> Jelajahi Sekarang
        </Link>
      </div>

      <div className="stats-container shadow-sm d-flex justify-content-around align-items-center bg-white p-4 rounded-3">
        <div className="stat-item text-center">
          <h3 className="fw-bold mb-0">
            <i className="bi bi-graph-up-arrow me-2 text-brown"></i>50+
          </h3>
          <p className="text-muted mb-0">Coffe Shop</p>
        </div>
        <div className="stat-item text-center px-md-5 border-start border-end">
          <h3 className="fw-bold mb-0">
            <i className="bi bi-geo-alt me-2 text-brown"></i>6
          </h3>
          <p className="text-muted mb-0">Area Kota</p>
        </div>
        <div className="stat-item text-center">
          <h3 className="fw-bold mb-0">
            <i className="bi bi-star me-2 text-brown"></i>2K+
          </h3>
          <p className="text-muted mb-0">Ulasan</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;