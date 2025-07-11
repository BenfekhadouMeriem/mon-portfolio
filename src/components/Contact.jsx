import githubPic from "../assets/icons/github.svg";
import linkdinPic from "../assets/icons/linkdin.svg";
import mailPic from "../assets/icons/mail.svg";
import whatsapPic from "../assets/icons/whatsap.svg";
import { useRef } from 'react';
import emailjs from 'emailjs-com';
import { Mail, User, MessageSquare } from 'lucide-react';

export default function Contact() {
  const formRef = useRef(null);
  const gradient = "url(#gradient-stroke)";
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      'service_hnionzt',     // remplace par ton vrai service ID
      'template_bvuq6rd',    // remplace par ton template ID
      formRef.current,
      '5Lt8bhdJXOjXuX3bB'         // remplace par ton public key EmailJS
    )
      .then((result) => {
        console.log(result.text);
        alert("Message sent successfully!");
        formRef.current.reset(); // reset le formulaire
      }, (error) => {
        console.log(error.text);
        alert("Error sending message. Please try again!");
      });
  };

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
        <form ref={formRef} onSubmit={sendEmail} className="contact-form">
          <div className="input-group">

            <div className="input-field">
              <span className="icon-gradient">
                <User size={20} style={{ stroke: gradient }} />
              </span>
              <input type="text" name="name" placeholder="Name" required />
            </div>

            <div className="input-field">
              <span className="icon-gradient">
                <Mail size={20} style={{ stroke: gradient }} />
              </span>
              <input type="email" name="email" placeholder="Email" required />
            </div>

            <div className="input-field textarea-field">
              <span className="icon-gradient">
                <MessageSquare size={20} style={{ stroke: gradient }} />
              </span>
              <textarea name="message" placeholder="Message" rows="6" required />
            </div>
          </div>

          <button type="submit" className="send-button">Send a message</button>
        </form>
      </div>


      <div className="social-icons1">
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
          href="mailto:benfekhadoumeriem@gmail.com"
          className="icon-circle gmail"
          aria-label="Email Contact"
        >
          <img src={mailPic} alt="Mail" />
        </a>

        <a
          href="https://wa.me/213792191310" // Remplace par ton numéro WhatsApp
          className="icon-circle whatsapp"
          aria-label="WhatsApp Chat"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={whatsapPic} alt="WhatsApp" />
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
      </div>
    </section>
  );
}

