import React from 'react'
import "./FooterStyles.css"
import { FaFacebook, FaHome, FaMailBulk, FaPhone, FaLinkedin, FaInstagram} from "react-icons/fa"

function Footer() {
  return (
    <div className="footer">
        <div className="footer-container">
            <div className="left">
                <div className="location">
                    <FaHome size={20} style={{color: "#ffffff", marginRight: "2rem"}}/>
                    <div>
                        <p>123 Housing Society.</p>
                        <p>Sri Lanka.</p>
                    </div>
                </div>
                <div className="phone">
                    <h4><FaPhone size={20} style={{color: "#ffffff", marginRight: "2rem"}}/>+94 712345678</h4>
                </div>
                <div className="email">
                    <h4><FaMailBulk size={20} style={{color: "#ffffff", marginRight: "2rem"}}/>akila@gmail.com</h4>
                </div>
            </div>
            
            <div className="right">
                <h4>About the company</h4>
                <p>Our company is dedicated to providing high-quality services and products to our customers.</p>
                <div className="social">
                    <FaFacebook size={20} style={{color: "#ffffff", marginRight: "2rem"}}/>
                    <FaInstagram size={20} style={{color: "#ffffff", marginRight: "2rem"}}/>
                    <FaLinkedin size={20} style={{color: "#ffffff", marginRight: "2rem"}}/>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Footer