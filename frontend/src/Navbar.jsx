import React from 'react';
import {Link} from "react-router-dom";
import  './Navbar.css'


function Navbar() {
  return (
    <nav>
    <div className="navbar">
        <Link to ="/">Home</Link>
        <Link to ="Destination/">Destination</Link>
        <Link to ="Packages/">Packages</Link>
        <Link to ="Contact/">Contact</Link>
    </div>
    </nav>
  )
}

export default  Navbar;
