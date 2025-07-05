import { Mail, User, MessageSquare } from 'lucide-react';

export default function Contact() {
  return (
    <div className="contact-container">
      <div className="contact-form">
        <h1>Contact</h1>
        
        <div className="input-group">
          <div className="input-field">
            <User className="icon" />
            <input type="text" placeholder="Name" />
          </div>
          
          <div className="input-field">
            <Mail className="icon" />
            <input type="email" placeholder="Email" />
          </div>
          
          <div className="input-field">
            <MessageSquare className="icon" />
            <input type="text" placeholder="Message" />
          </div>
        </div>
        
        <button className="send-button">Send a message</button>
        
        <div className="navigation">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Skills</a>
          <a href="#">Projects</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </div>
  );
}
