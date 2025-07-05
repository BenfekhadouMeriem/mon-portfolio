import React from 'react';
import { FaLaptopCode, FaMobileAlt, FaPuzzlePiece } from 'react-icons/fa';
import backPic from '../assets/back.jpg';

export default function About() {
  return (
    <section id="about" className="about-section">
      <h2 className="about-title">About Me</h2>
      <div className="about-content">
        <div className="profile-image-container">
          <div className="image-wrapper">
            <img src={backPic} alt="Meriem Benfekhadou" className="profile-image" />
          </div>
        </div>
        <div className="about-text">
          <h3 className="name">I'm Meriem Benfekhadou</h3>
          <p className="description">
            Software Engineering Master's student at USTHB and freelance web/mobile developer in Algiers.
            <br />
            I create tailored solutions using Laravel, React, Flutter, and more for startups and businesses.
          </p>
          <div className="skills-list">
            <button className="skill-button">
              <span className="skill-icon"><FaLaptopCode /></span>
              <span className="skill-text">Web Application Development</span>
            </button>
            <button className="skill-button">
              <span className="skill-icon"><FaMobileAlt /></span>
              <span className="skill-text">Mobile Application Development</span>
            </button>
            <button className="skill-button">
              <span className="skill-icon"><FaPuzzlePiece /></span>
              <span className="skill-text">Problem Solving</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Gradient SVG definition */}
      <svg width="0" height="0" style={{position: 'absolute'}}>
        <linearGradient id="text-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="27%" stopColor="#A020F0" />
          <stop offset="100%" stopColor="#FA6D60" />
        </linearGradient>
      </svg>
    </section>
  );
}