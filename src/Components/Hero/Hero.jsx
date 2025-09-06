import React from 'react'
import './Hero.css'
import UserImage from '../../assets/image2.png'
import resume from '../../assets/resume.png'
import AnchorLink from 'react-anchor-link-smooth-scroll'
const Hero = () => {
  return (

    <div className='hero' id='home'>

      <img src={UserImage} alt="" />

      <h1> <span>I'm Ishtiyaque</span>, <br />Full Stack Developer</h1>

      <p>I create seamless digital experiences from concept to deployment.</p>

      <div className='hero-action'>
        
        <div className="hero-connect">
          <AnchorLink className='anchor-link' offset={50} href='#contact'><p onClick={() => setMenu("contact")}>Connect With Me</p></AnchorLink>
        </div>
        
        <div className="hero-resume">
           <a href={resume} download="Md-Ishtiyaque-Resume.pdf"
           style={{
      display: "inline-block",
      padding: "5px 20px",
      color:"white",
      textDecoration: "none", 
      textAlign: "center",
      cursor: "pointer",
    }}

           
           
           
           > My Resume</a>
        </div>

      </div>
    </div>
  )
}

export default Hero
