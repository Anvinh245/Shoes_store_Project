import React from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBox from './SearchBox';
import './Header.css';

function Header() {
  const navigate = useNavigate();

  return (
    <header className="main-header">
      {/* LOGO */}
      <div className="header-logo-section" onClick={() => navigate('/')}>
        <img
          src="http://localhost:5000/images/logo12.png"
          alt="Logo"
          className="header-logo-img"
        />
        <h1 className="header-title">SPORT STORE</h1>
      </div>
      <SearchBox />
      <div className="header-cart-section" onClick={() => navigate('/cart')}>
        🛒 Giỏ hàng
      </div>
    </header>
  );
}

export default Header;