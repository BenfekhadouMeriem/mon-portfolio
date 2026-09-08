import { useState } from "react";
import { FaDownload } from "react-icons/fa";
import { useI18n } from "../../i18n/I18nProvider";
import profilePic from "../assets/profile.jpg";
import githubPic from "../assets/icons/github.svg";
import linkdinPic from "../assets/icons/linkdin.svg";
import mailPic from "../assets/icons/mail.svg";
import nodePic from "../assets/icons/node.svg";
import htmlPic from "../assets/icons/html1.svg";
import reactPic from "../assets/icons/react1.svg";
import resume from "../assets/resume.pdf";

const Hero = () => {
  const { t } = useI18n();
  const [clicked, setClicked] = useState(false);
  const [pdfState, setPdfState] = useState<"idle" | "loading" | "done" | "error">("idle");

  const handleDownloadPdf = async () => {
    setPdfState("loading");
    try {
      const { generatePortfolioPdf } = await import("../../lib/portfolioPdf");
      await generatePortfolioPdf();
      setPdfState("done");
    } catch {
      setPdfState("error");
    }
  };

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
          {t("hero.greeting")}
        </h1>
        <h2>{t("hero.role")}</h2>
        <p className="hero-tagline">{t("hero.tagline")}</p>


        {/* Bouton CV + Réseaux sociaux */}
        <div className="button-social-container">
          <a href={resume} download className="resume-btn">
            {t("hero.resume")} <FaDownload className="btn-icon" aria-hidden="true" />
          </a>

          <button
            type="button"
            className="portfolio-pdf-btn"
            data-testid="pdf-download"
            data-state={pdfState}
            onClick={handleDownloadPdf}
            disabled={pdfState === "loading"}
            aria-busy={pdfState === "loading"}
          >
            {pdfState === "loading" ? t("hero.pdf.loading") : t("hero.pdf")}
            <FaDownload className="btn-icon" aria-hidden="true" />
          </button>
          <span className="contact-visually-hidden" role="status" aria-live="polite" data-testid="pdf-status">
            {pdfState === "loading"
              ? t("hero.pdf.status.loading")
              : pdfState === "done"
              ? t("hero.pdf.status.done")
              : pdfState === "error"
              ? t("hero.pdf.status.error")
              : ""}
          </span>

          <div className="social-icons">
            <a
              href="https://github.com/BenfekhadouMeriem"
              className="icon-circle github"
              aria-label={t("a11y.github")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={githubPic} alt="GitHub" />
            </a>

            <a
              href="https://www.linkedin.com/in/meriem-benfekhadou-b38846315/"
              className="icon-circle linkedin"
              aria-label={t("a11y.linkedin")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={linkdinPic} alt="LinkedIn" />
            </a>

            <a
              href="mailto:benfekhadoumeriem@gmail.com"
              className="icon-circle gmail"
              aria-label={t("a11y.email")}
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

        <div className="tech-icon tech-node" aria-label={t("a11y.skill", { name: "Node.js" })}>
          <img src={nodePic} alt="Node" />
        </div>

        <div className="tech-icon tech-html" aria-label={t("a11y.skill", { name: "HTML5" })}>
          <img src={htmlPic} alt="Html" />
        </div>

        <div className="tech-icon tech-react" aria-label={t("a11y.skill", { name: "React" })}>
          <img src={reactPic} alt="React" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
