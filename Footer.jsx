import React from 'react';

const Footer = () => {
  return (
    <footer className="footer-section py-5 text-white" style={{ backgroundColor: '#3E2712' }}>
      <div className="container">
        <div className="row g-4">

          <div className="col-md-4">
            <h4 className="fw-bold mb-4">☕ KedaiKopi</h4>
            <p className="opacity-75 small" style={{ lineHeight: '1.8' }}>
              Temukan coffeeshop terbaik di Purbalingga dan Purwokerto. 
              Rekomendasi terpercaya dari komunitas pecinta kopi.
            </p>
          </div>

          <div className="col-md-4">
            <h5 className="fw-bold mb-4">Jelajahi</h5>
            <ul className="list-unstyled opacity-75 small">
              <li className="mb-2">Purbalingga</li>
              <li>Purwokerto</li>
            </ul>
          </div>

          <div className="col-md-4">
            <h5 className="fw-bold mb-4">Tentang</h5>
            <ul className="list-unstyled opacity-75 small">
              <li className="mb-2">Tentang Kami</li>
              <li className="mb-2">Hubungi Kami</li>
              <li>Kebijakan Privasi</li>
            </ul>
          </div>
        </div>
        
        <hr className="mt-5 opacity-25" />
        <div className="d-flex justify-content-between align-items-center small opacity-50">
          <p className="mb-0">© 2026 KedaiKopi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;