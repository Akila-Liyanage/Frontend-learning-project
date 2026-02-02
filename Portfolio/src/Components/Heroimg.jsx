import "./HeroimgStyle.css";
import React from 'react'
import IntoImg from "../Assets/intro-bg.jpg";
import { Link } from "react-router-dom";


function Heroimg() {
  return (
    <div className="hero">
      <div className="mask">
        <img className="into-img" src={IntoImg} alt="introimg"></img>
      </div>
      <div className="content">
        <p>HI, I AM A FREELANCER.</p>
        <h1>React Developer.</h1>
        <div>
          <Link to="/projects" className="btn">Projects</Link>
          <Link to="/contact" className="btn btn-light">Contact</Link>
        </div>
      </div>
    </div>
  )
}

export default Heroimg
