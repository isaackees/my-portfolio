import React, { useState } from 'react'
import NavLink from '../NavLink/NavLink';
import './Header.css';

const Header = () => {
  const [theme, setTheme] = useState( { initialState: false })
  return (
    <header>
        <div className="themeWrapper">
          <button onClick={() => {
            setTheme(!theme)
          }} className='themeBtn'> 
          { theme ? "light" : "dark"} 
          </button>
        </div>
        <div className="header_brand">
            <h1>MY PORTFOLIO</h1>
        </div>
        <nav className="header_nav">
            <NavLink href="#home" label= "Home" />
            <NavLink href="#about" label= "About"/>
            <NavLink href="#contact" label= "Contact Us" />
        </nav>
    </header>

  )
}

export default Header