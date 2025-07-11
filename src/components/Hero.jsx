import React, { useState } from "react";
import { FaDownload } from "react-icons/fa";
import { Github, Linkedin} from 'lucide-react';
import { SiNodedotjs, SiHtml5, SiReact } from "react-icons/si";
import profilePic from "../assets/profile.jpg";
import githubPic from "../assets/icons/github.svg";
import linkdinPic from "../assets/icons/linkdin.svg";
import mailPic from "../assets/icons/mail.svg";
import nodePic from "../assets/icons/node.svg";
import htmlPic from "../assets/icons/html1.svg";
import reactPic from "../assets/icons/react1.svg";
import resume from "../assets/resume.pdf";

const Hero = () => {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(!clicked); // toggle zoom
  };

  return (
    <section id="home" className="hero">
      {/* Texte d'introduction */}
      <div className="hero-text">
        <h1
          className={clicked ? "clicked-title" : ""}
          onClick={handleClick}
        >
          Hi, I'm Meriem BENFEKHADOU
        </h1>
        <h2>Full Stack Developer</h2>
        <p>
          Crafting modern, responsive, and user-friendly websites with passion
          and precision.
        </p>

        {/* Bouton CV + Réseaux sociaux */}
        <div className="button-social-container">
          <a href={resume} download className="resume-btn">
            Download Resume <FaDownload style={{ marginLeft: "8px" }} />
          </a>

          <div className="social-icons">
            <a
              href="https://github.com/BenfekhadouMeriem"
              className="icon-circle github"
              aria-label="GitHub Profile"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={githubPic} alt="GitHub" />
            </a>

            <a
              href="https://www.linkedin.com/in/meriem-benfekhadou-b38846315/"
              className="icon-circle linkedin"
              aria-label="LinkedIn Profile"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={linkdinPic} alt="LinkdIn" />
            </a>

            <a
              href="mailto:benfekhadoumeriem@gmail.com"
              className="icon-circle gmail"
              aria-label="Email Contact"
            >
              <img src={mailPic} alt="Mail" />
            </a>
          </div>
        </div>
      </div>

      {/* Image et icônes tech */}
      <div className="profile-image-container">
        <div className="image-wrapper">
          <img src={profilePic} alt="Meriem" className="profile-image" />
        </div>

        <div className="tech-icon tech-node" aria-label="Node.js Skill">
          <img src={nodePic} alt="Node" />
        </div>

        <div className="tech-icon tech-html" aria-label="HTML5 Skill">
          <img src={htmlPic} alt="Html" />
        </div>

        <div className="tech-icon tech-react" aria-label="React Skill">
          <img src={reactPic} alt="React" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
