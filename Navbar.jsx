import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [navSearch, setNavSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (navSearch.trim()) {
      navigate(`/jelajah?search=${navSearch}`);
      setNavSearch(""); 
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white fixed-top shadow-sm px-md-5">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
          <span className="me-2">☕</span> KedaiKopi
        </Link>
        
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item px-2">
              <NavLink 
                className={({ isActive }) => isActive ? "nav-link fw-bold text-brown" : "nav-link"} 
                to="/"
              >
                Beranda
              </NavLink>
            </li>
            <li className="nav-item px-2">
              <NavLink 
                className={({ isActive }) => isActive ? "nav-link fw-bold text-brown" : "nav-link"} 
                to="/jelajah"
              >
                Jelajahi
              </NavLink>
            </li>

            <li className="nav-item px-2">
              <form onSubmit={handleSearch} className="d-flex align-items-center bg-light rounded-pill px-3 py-1">
                <input 
                  type="text" 
                  className="form-control border-0 bg-transparent shadow-none" 
                  placeholder="Cari Cafe..." 
                  style={{ width: '150px', fontSize: '0.85rem' }}
                  value={navSearch}
                  onChange={(e) => setNavSearch(e.target.value)}
                />
                <button type="submit" className="btn p-0 border-0">
                  <i className="bi bi-search text-muted"></i>
                </button>
              </form>
            </li>

            <li className="nav-item ms-lg-3">
              <Link to="/masuk" className="btn btn-dark px-4 rounded-3 text-white" style={{backgroundColor: '#5D3A1A', border: 'none'}}>
                Masuk
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;