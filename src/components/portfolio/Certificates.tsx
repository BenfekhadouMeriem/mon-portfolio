import { useState } from "react";
import { FaTimes } from "react-icons/fa";
import { useI18n } from "../../i18n/I18nProvider";
import univerImg from "../assets/certificates/univer-internship.jpg";
import conciergiteImg from "../assets/certificates/conciergite.jpg";
import accentflowImg from "../assets/certificates/accentflow.png";
import codeYourCareerImg from "../assets/certificates/code-your-career.jpg";
import experiaImg from "../assets/certificates/experia.jpg";
import ideathonImg from "../assets/certificates/ideathon.jpg";

interface Certificate {
  image: string;
  id: string;
  dateKey: string;
  category: "freelance" | "internship" | "hackathon";
}

const certificates: Certificate[] = [
  { image: conciergiteImg, id: "conciergite", dateKey: "date.2026-04", category: "freelance" },
  { image: univerImg, id: "univer", dateKey: "date.2025-08", category: "internship" },
  { image: codeYourCareerImg, id: "cyc", dateKey: "date.2025-06", category: "hackathon" },
  { image: experiaImg, id: "experia", dateKey: "date.2025-02", category: "hackathon" },
  { image: accentflowImg, id: "accentflow", dateKey: "date.2024-05", category: "freelance" },
  { image: ideathonImg, id: "ideathon", dateKey: "date.2024-10", category: "hackathon" },
];

export default function Certificates() {
  const { t } = useI18n();
  const [lightbox, setLightbox] = useState<(Certificate & { title: string }) | null>(null);

  return (
    <section id="certificates" className="certificates-section">
      <h2 className="cert-title">{t("cert.title")}</h2>
      <p className="cert-subtitle">{t("cert.subtitle")}</p>

      <div className="cert-grid">
        {certificates.map((c) => {
          const title = t(`cert.${c.id}.title`);
          return (
            <article key={c.id} className="cert-card" onClick={() => setLightbox({ ...c, title })}>
              <div className="cert-image-wrap">
                <img src={c.image} alt={title} loading="lazy" />
                <span className={`cert-badge cert-badge-${c.category}`}>
                  {t(`cert.cat.${c.category}`)}
                </span>
              </div>
              <div className="cert-info">
                <h3>{title}</h3>
                <p className="cert-issuer">{t(`cert.${c.id}.issuer`)}</p>
                <p className="cert-date">{t(c.dateKey)}</p>
              </div>
            </article>
          );
        })}
      </div>

      {lightbox && (
        <div className="cert-lightbox" onClick={() => setLightbox(null)}>
          <button className="cert-close" aria-label={t("cert.close")}>
            <FaTimes />
          </button>
          <img
            src={lightbox.image}
            alt={lightbox.title}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
