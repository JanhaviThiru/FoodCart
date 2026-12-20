import React, { useState } from "react";
import Navbar from "./Navbar.jsx";
import Home from './Home.jsx'
import About from './About.jsx'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Contact from "./Contact.jsx";
import Footer from "./Footer.jsx";

const App = ()=>{
    let [count, setCount] = useState(0)

    let addToCart = () =>{
        setCount(count+1)
    }

    return(
        <BrowserRouter>
            <Navbar count={count} setCount={setCount} />
            <Routes>
                <Route path="/" element={<Home setCount={setCount} addToCart={addToCart} />} />
                <Route path="/about" element={<About/>} />
                <Route path="/contact" element={<Contact/>} />
            </Routes>
            <Footer />
        </BrowserRouter>
    )
}
export default App