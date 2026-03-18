import React from 'react'
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  
  return (
        <nav className="navbar">
          <div className="logo">MyReact</div>

          <ul className={open ? "nav-links active" : "nav-links"}>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/service">Service</Link></li>
              <li><Link to="/contact">Contact</Link></li>
          </ul>

          <div className="nav-right">
            <button className="login">Login</button>
            <button className="register">Register</button>
          </div>
        </nav>
  )
}

export default Navbar