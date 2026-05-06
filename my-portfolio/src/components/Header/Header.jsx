import React from 'react'
import './Header.css';

const Header = () => {
  return (
    <header>
        <div className="header_brand">
            <h1>My PortFolio</h1>
        </div>
        <nav className="header_nav">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
        </nav>
    </header>

  )
}

export default Header