import React from "react";
import "./about.css";
import AboutImg from "../../assets/image2.png";
const about = () => {
  return (
    <div id="about" className="about">
      <div className="about-title">
        <h1>About Me</h1>
      </div>
      
      <div className="about-section">
        <div className="about-right">
          <div className="about-para">
             
            <p>A passionate Full Stack Developer with a strong foundation in problem-solving and a keen eye for creating scalable, user-friendly applications. Always eager to learn new technologies and contribute to impactful projects</p>
          </div>

          <div className="about-skills">

            <div className="about-skill">
              <p>HTML & CSS </p>
              <hr style={{ width: "50%" }} />
            </div>

            <div className="about-skill">
              <p>MongoDB </p>
              <hr style={{ width: "50%" }} />
            </div>

            <div className="about-skill">
              <p>React JS </p>
              <hr style={{ width: "70%" }} />
            </div>

            <div className="about-skill">
              <p>Javascript </p>
              <hr style={{ width: "60%" }} />
            </div>

            <div className="about-skill">
              <p>Express Js </p>
              <hr style={{ width: "40%" }} />
            </div>

          </div>
        </div>
      </div>
{/* Achievements */}
      <div className="about-achievements">

        <div className="about-achievement">
     
         <p>Technologies Learned</p>
        </div>

        <hr />

        <div className="about-achievement">
         
         <p>Projects Built</p>
        </div>

        <hr />

        <div className="about-achievement">
        
         <p>Ongoing Journey</p>
        </div>


      </div>
    </div>
  );
};

export default about;
