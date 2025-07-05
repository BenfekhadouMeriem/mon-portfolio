import React, { useState } from "react";
import { FaDownload } from "react-icons/fa";
import { Github, Linkedin} from 'lucide-react';
import { SiNodedotjs, SiHtml5, SiReact } from "react-icons/si";
import profilePic from "../assets/profile.jpg";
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
              href="https://github.com/yourusername"
              className="icon-circle github"
              aria-label="GitHub Profile"
              
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={26} />
            </a>

            <a
              href="https://linkedin.com/in/yourusername"
              className="icon-circle linkedin"
              aria-label="LinkedIn Profile"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={26} />
            </a>

            <a
              href="mailto:your.email@example.com"
              className="icon-circle gmail"
              aria-label="Email Contact"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="mail-icon"
                width="32"
                height="32"
              >
                <defs>
                  <linearGradient id="gmailStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#EA4335" />
                    <stop offset="25%" stopColor="#FBBC05" />
                    <stop offset="50%" stopColor="#34A853" />
                    <stop offset="100%" stopColor="#4285F4" />
                  </linearGradient>
                </defs>
                <path
                  d="M22 7L13.009 12.727a2 2 0 0 1-2.018 0L2 7"
                  stroke="url(#gmailStroke)"
                  strokeWidth="1.5"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect
                  x="2"
                  y="4"
                  width="20"
                  height="16"
                  rx="2"
                  stroke="url(#gmailStroke)"
                  strokeWidth="1.5"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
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
          <SiNodedotjs color="white" size={24} />
        </div>

        <div className="tech-icon tech-html" aria-label="HTML5 Skill">
          <SiHtml5 color="white" size={24} />
        </div>

        <div className="tech-icon tech-react" aria-label="React Skill">
          <SiReact color="black" size={24} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
