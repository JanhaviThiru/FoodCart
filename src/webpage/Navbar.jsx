import React from "react";
import './Navbar.css'
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";



const Navbar = ({count})=>{
    return(
        <div className="navbar">
            <div className="logo">
                🍔 Foodie
            </div>
            <nav>
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
                <Link to="/"><FaShoppingCart /><span style={{position: 'absolute',top:"18px"}}> {count}</span></Link>
                
                
            </nav>
        </div>
    )
}
export default Navbar