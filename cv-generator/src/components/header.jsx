import React from 'react';
import './component.css'
import logo from '../assets/logo.jpg'; // Import the image

const Header = () => {
  return (
    <header className="header">
      <div className='logo'>
        <img 
        src={logo}
        alt='website-logo'
        className='logo-img'></img>
      </div>
    </header>
  );
};

export default Header;