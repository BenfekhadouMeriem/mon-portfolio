import githubPic from "../assets/icons/github.svg";
import linkdinPic from "../assets/icons/linkdin.svg";
import mailPic from "../assets/icons/mail.svg";
import whatsapPic from "../assets/icons/whatsap.svg";

import { Mail, User, MessageSquare } from 'lucide-react';

export default function Contact() {
  const gradient = "url(#gradient-stroke)";

  return (
    <section id="contact" className="contact-section">
      <svg width="0" height="0">
        <defs>
          <linearGradient id="gradient-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A020F0" />
            <stop offset="100%" stopColor="#FA6D60" />
          </linearGradient>
        </defs>
      </svg>

      <h2 className="contact-title">Contact</h2>

      <div className="contact-container">
        <div className="contact-form">
          <div className="input-group">

            <div className="input-field">
              <span className="icon-gradient"><User size={20} style={{ stroke: gradient }} /></span>
              <input type="text" placeholder="Name" />
            </div>

            <div className="input-field">
              <span className="icon-gradient"><Mail size={20} style={{ stroke: gradient }} /></span>
              <input type="email" placeholder="Email" />
            </div>

            <div className="input-field textarea-field">
              <span className="icon-gradient"><MessageSquare size={20} style={{ stroke: gradient }} /></span>
              <textarea placeholder="Message" rows="6" />
            </div>
          </div>

          <button className="send-button">Send a message</button>
        </div>
      </div>
      <div className="social-icons1">
        <a
          href="https://github.com/yourusername"
          className="icon-circle github"
          aria-label="GitHub Profile"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={githubPic} alt="GitHub" />
        </a>

        <a
          href="mailto:your.email@example.com"
          className="icon-circle gmail"
          aria-label="Email Contact"
        >
          <img src={mailPic} alt="Mail" />
        </a>

        <a
          href="https://wa.me/213XXXXXXXXX" // Remplace par ton numéro WhatsApp
          className="icon-circle whatsapp"
          aria-label="WhatsApp Chat"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={whatsapPic} alt="WhatsApp" />
        </a>

        
        <a
          href="https://linkedin.com/in/yourusername"
          className="icon-circle linkedin"
          aria-label="LinkedIn Profile"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={linkdinPic} alt="LinkdIn" />
        </a>
      </div>
    </section>
  );
}

