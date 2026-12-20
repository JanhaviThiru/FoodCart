import React from "react";
import './About.css'
import Momos from '../assets/Momos.jpg'

const About = () =>{
    return(
        <section className="about-section">
            <div className="about-content">
            <div className="about-text">
                <h1>About Us</h1>
                <p>Welcome to Foodie! We’re thrilled to have you here. Whether you’re stopping by for a quick bite or a long, relaxed dinner, enjoy fresh, scratch-made dishes crafted with love. </p>
                <p>Take a look at our menu or book your table below!</p>
                <button className="learn-more">Learn More</button>
            </div>

            <div className="about-img">
                <img src={Momos} alt="About Foodie"></img>
            </div>
          </div>  
        </section>
    )
}
export default About