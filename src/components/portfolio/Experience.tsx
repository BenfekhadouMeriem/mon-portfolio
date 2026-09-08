import React, { memo } from "react";
import { useI18n } from "../../i18n/I18nProvider";

const EXPERIENCES = [
  { id: "itdev", type: "fulltime", current: true },
  { id: "codeway", type: "parttime", current: true },
  { id: "conciergite", type: "freelance" },
  { id: "univer", type: "internship" },
  { id: "accentflow", type: "freelance" },
  { id: "haddadou", type: "freelance" },
  { id: "agrifood", type: "internship" },
];

function Experience() {
  const { t } = useI18n();

  return (
    <section id="experience" className="experience-section experience-section--compact">
      <h2 className="exp-title">{t("exp.title")}</h2>

      <ol className="exp-timeline exp-timeline--compact">
        {EXPERIENCES.map((x) => (
          <li key={x.id} className={`exp-item${x.current ? " exp-item--current" : ""}`}>
            <span className="exp-marker" aria-hidden="true" />

            <article className="exp-card exp-card--compact">
              <header className="exp-card-head">
                <div className="exp-head-main">
                  <h3 className="exp-role">{t(`exp.${x.id}.role`)}</h3>
                  <p className="exp-company">
                    {t(`exp.${x.id}.company`)} · {t(`exp.type.${x.type}`)}
                  </p>
                </div>
                <span className="exp-period">{t(`exp.${x.id}.period`)}</span>
              </header>

              <p className="exp-summary">{t(`exp.${x.id}.b1`)}</p>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default memo(Experience);
