import React from 'react'
import './NavLink.css'

const NavLink = ({href, label}) => {
  return (
    <a href={href} className='navLink'> {label} </a>
  )
}

export default NavLink