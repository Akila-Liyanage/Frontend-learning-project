import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import HeroImg2 from '../Components/HeroImg2'
import Aboutcontent from '../Components/Aboutcontent'

function About() {
  return (
    <div>
      <Navbar />
      <HeroImg2 heading="ABOUT ME" text="Im a Front-End Developer"/>
      <Aboutcontent />
      <Footer />
    </div>
  )
}

export default About
