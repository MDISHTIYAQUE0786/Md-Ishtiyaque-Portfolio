import React from 'react'
 import menuIcon from '../../assets/menuIcon.png'
 import crossImg from '../../assets/crossImg.png'

import { useState,useRef } from 'react'
import './Navbar.css'
import AnchorLink from 'react-anchor-link-smooth-scroll'
const Navbar = () => {

  const [menu, setMenu] = useState("home");
  const menuRef=useRef();

  const openMenu=()=>{
    menuRef.current.style.right="0"
  }
  const closeMenu=()=>{
    menuRef.current.style.right="-350px"
  }
  return (
    <div className='navbar'>
        <img src={menuIcon} onClick={openMenu} alt="" className='nav-open' />
      <ul  ref={menuRef}     className="nav-menu">
       <img src={crossImg} onClick={closeMenu} alt="" className='nav-close' />
        <li> <AnchorLink className='anchor-link' offset={50} href='#home'><p onClick={() => setMenu("home")}>Home</p></AnchorLink></li>

        <li> <AnchorLink className='anchor-link' offset={50} href='#about'><p onClick={() => setMenu("about")}>About </p></AnchorLink></li>

      
         <li> <AnchorLink className='anchor-link' offset={50} href='#services'><p onClick={() => setMenu("services")}>Services</p></AnchorLink></li>

         <li> <AnchorLink className='anchor-link' offset={50} href='#work'><p onClick={() => setMenu("work")}>Portfolio</p></AnchorLink></li>

        <li> <AnchorLink className='anchor-link' offset={50} href='#contact'><p onClick={() => setMenu("contact")}>Contact</p></AnchorLink></li>
      </ul>

      <div className="nav-connect">
  
        <AnchorLink className='anchor-link' offset={50} href='#contact'><p onClick={() => setMenu("contact")}>Connect With Me</p></AnchorLink>
      </div>
    </div>
  )
}

export default Navbar
