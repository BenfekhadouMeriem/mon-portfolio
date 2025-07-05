import { useState } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default function Projects() {
  const [activeTab, setActiveTab] = useState("web");

  const projects = {
    web: [
      {
        image: "https://via.placeholder.com/300x150",
        desc:
          "A clean, focused checkout UI for an e-commerce platform. Designed to reduce friction and maximize conversions through clear layout, validation, and trust-building elements.",
      },
      {
        image: "https://via.placeholder.com/300x150",
        desc:
          "Clinic management dashboard built for clarity and efficiency. Prioritizes quick access to patient data, appointment stats, and admin tools via clear layout and visual hierarchy.",
      },
      {
        image: "https://via.placeholder.com/300x150",
        desc:
          "Corporate website for an Algerian agri-food distributor, focused on trust-building through clear structure, strong visuals, and intuitive navigation.",
      },
    ],
    mobile: [
      {
        image: "https://via.placeholder.com/300x150",
        desc:
          "Mobile App for a fitness tracker, offering personalized workout plans, progress tracking, and gamified challenges for user engagement.",
      },
      {
        image: "https://via.placeholder.com/300x150",
        desc:
          "Food delivery mobile app with sleek UI, smart recommendations, and live order tracking, designed to enhance user convenience.",
      },
    ],
  };

  return (
    <section id="projects" className="projects-section">
      <h2 className="project-title">My Projects</h2>

      <div className="project-tabs">
        <button
          className={`tab ${activeTab === "web" ? "active" : ""}`}
          onClick={() => setActiveTab("web")}
        >
          <span className="tab-text">Web Application</span>
        </button>
        <button
          className={`tab ${activeTab === "mobile" ? "active" : ""}`}
          onClick={() => setActiveTab("mobile")}
        >
          <span className="tab-text">Mobile Application</span>
        </button>
      </div>

      <div className="projects-grid">
        {projects[activeTab].map((project, index) => (
          <div className="project-card" key={index}>
            <img
              src={project.image}
              alt={`Project ${index + 1}`}
              className="project-image"
            />
            <p className="project-desc">{project.desc}</p>
            <div className="project-links">
              <button className="repo-btn">
                <span className="link-icon"><FaGithub /> </span>
                <span className="link-text">Repository </span>
              </button>
              <button className="demo-btn">
                <span className="link-icon"><FaExternalLinkAlt /> </span> 
                <span className="link-text">Demo </span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
