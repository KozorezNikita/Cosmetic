import React from "react";
import { Link } from "react-router-dom";


function Navbar() {
  return (
    <div className="navbar">
      <p>YOUR COSMETIC</p>
      <div className="navlinks">
        <Link to="/">Guidebook</Link>
        <Link to="/About">About</Link>
      </div>
    </div>
  );
}

export default Navbar;