import { useState } from "react";
import { FaGithub, FaExternalLinkAlt, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import globalAgriImg from "../assets/project/agri.png";
import hackathonImg from "../assets/project/hackathon.png";
import omcImg from "../assets/project/omc.png";
import suiqgameImg from "../assets/project/suiqgame.png";
import innoImg from "../assets/project/inno.png";
import appImg from "../assets/project/app1.png";
import conciergiteImg from "../assets/project/conciergiteImg.jpg"


export default function Projects() {
  const [activeTab, setActiveTab] = useState("web");
  const [startIndex, setStartIndex] = useState(0);

  const projects = {
    web: [
      {
        image: conciergiteImg,
        desc: "Site vitrine dynamique avec contenu entièrement modifiable via une interface admin (textes, images, sections…). Intégration d’un module de statistiques pour le suivi du trafic, des clics et des conversions.\n Développé avec Next.js, React et PostgreSQL pour des performances optimales et une gestion efficace des données.",
        repo: null,
        demo: "https://conciergite.com/",
        tech: "Next js + React + PostgreSQL",
      },
      {
        image: globalAgriImg,
        desc: "Global Agri Food: Corporate website for an Algerian agri-food distributor, built during my internship and used as my license PFE. Features admin login (admin/adminadmin) and focuses on trust-building with clear structure and intuitive navigation.",
        repo: null,
        demo: "https://global-agrifood.rf.gd/",
        tech: "Laravel + sql",
      },
      {
        image: omcImg,
        desc: "OMC Portfolio: Personal portfolio website created as a member of the OMC club, showcasing clean design and responsive layout.",
        repo: "https://github.com/BenfekhadouMeriem/porfolio-omc",
        demo: "https://benfekhadoumeriem.github.io/porfolio-omc/",
        tech: "React + Tailwind CSS",
      },
      {
        image: hackathonImg,      
        desc: "MySite: Web app built during an OMC hackathon. Features a modern responsive UI and admin login (admin@example.com / 1234), focused on clean structure and intuitive user experience.",
        repo: null,
        demo: "https://mysite-xi-rouge.vercel.app/",
        tech: "React + Tailwind CSS",
      },
      {
        image: suiqgameImg,
        desc: "Squid Game: A web-based 'Red Light, Green Light' game inspired by the series, built with vanilla web technologies for an engaging user experience.",
        repo: "https://github.com/BenfekhadouMeriem/squid-game",
        demo: "https://benfekhadoumeriem.github.io/squid-game/games/red-light-green-light.html",
        tech: "HTML + CSS + JavaScript",
      },
    ],
    desktop: [
      {
        image: innoImg,
        desc: "Inno Medical: Desktop application for a mini-enterprise, managing stock, invoices, and other business operations with a focus on efficiency.",
        repo: null,
        demo: "https://drive.google.com/file/d/1_6gFQeVLIzz34WnUoTfzOpmfCgEs3Nfk/view?usp=sharing",
        tech: "PHP + sqlite",
      },
    ],
    mobile: [
      {
        image: appImg,
        desc: "E-Learning App: Mobile application for a startup, offering podcasts, a chatbot, games, and educational content to enhance learning experiences.",
        repo: null,
        demo: "https://drive.google.com/file/d/1tEJGk6vjWSZTI5d4cBsPnPGjTUI2Iekn/view?usp=sharing",
        tech: "Flutter + Dart + Firebase",
      },
    ],
  };

  const projectsToShow = projects[activeTab].slice(startIndex, startIndex + 3);
  const totalProjects = projects[activeTab].length;
  const canGoNext = startIndex + 3 < totalProjects;
  const canGoPrev = startIndex > 0;

  const handleNext = () => {
    if (canGoNext) {
      setStartIndex(startIndex + 3);
    }
  };

  const handlePrev = () => {
    if (canGoPrev) {
      setStartIndex(startIndex - 3);
    }
  };

  return (
    <section id="projects" className="projects-section">
      <h2 className="project-title">My Projects</h2>

      <div className="project-tabs">
        <button
          className={`tab ${activeTab === "web" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("web");
            setStartIndex(0);
          }}
        >
          <span className="tab-text">Web Applications</span>
        </button>
        <button
          className={`tab ${activeTab === "desktop" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("desktop");
            setStartIndex(0);
          }}
        >
          <span className="tab-text">Desktop Applications</span>
        </button>
        <button
          className={`tab ${activeTab === "mobile" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("mobile");
            setStartIndex(0);
          }}
        >
          <span className="tab-text">Mobile Applications</span>
        </button>
      </div>

      <div className="projects-carousel">
        <button
          className={`arrow-btn ${!canGoPrev ? "disabled" : ""}`}
          onClick={handlePrev}
          disabled={!canGoPrev}
        >
          <FaArrowLeft />
        </button>
        <div className="projects-grid">
          {projectsToShow.map((project, index) => (
            <div className="project-card" key={index}>
              {project.video ? (
                <video
                  src={project.video}
                  controls
                  className="project-video"
                  width="100%"
                >
                  Your browser does not support the video tag.
                </video>
              ) : (
                <img
                  src={project.image}
                  alt={`Project ${startIndex + index + 1}`}
                  className="project-image"
                />
              )}
              <p className="project-desc">{project.desc}</p>
              <p className="project-tech">Tech: {project.tech}</p>
              <div className="project-links">
                {project.repo && (
                  <a href={project.repo} target="_blank" rel="noopener noreferrer">
                    <button className="repo-btn">
                      <span className="link-icon"><FaGithub /></span>
                      <span className="link-text">Repository</span>
                    </button>
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    <button className="demo-btn">
                      <span className="link-icon"><FaExternalLinkAlt /></span>
                      <span className="link-text">Demo</span>
                    </button>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
        <button
          className={`arrow-btn ${!canGoNext ? "disabled" : ""}`}
          onClick={handleNext}
          disabled={!canGoNext}
        >
          <FaArrowRight />
        </button>
      </div>
    </section>
  );
}
