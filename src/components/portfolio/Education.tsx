import React, { memo } from "react";
import { useI18n } from "../../i18n/I18nProvider";

const DEGREES = ["master", "licence"];
const LANGS_KEYS = ["ar", "fr", "en"];

function Education() {
  const { t } = useI18n();

  return (
    <section id="education" className="education-section">
      <h2 className="edu-title">{t("edu.title")}</h2>

      <div className="edu-grid">
        <ul className="edu-list">
          {DEGREES.map((d) => (
            <li key={d} className="edu-item">
              <h3 className="edu-degree">{t(`edu.${d}.degree`)}</h3>
              <p className="edu-meta">
                {t(`edu.${d}.school`)} · {t(`edu.${d}.period`)}
              </p>
            </li>
          ))}
        </ul>

        <div className="edu-langs">
          <h3 className="edu-langs-title">{t("edu.langs.title")}</h3>
          <ul>
            {LANGS_KEYS.map((l) => (
              <li key={l}>{t(`edu.lang.${l}`)}</li>
            ))}
          </ul>
          <p className="edu-location">{t("edu.location")}</p>
        </div>
      </div>
    </section>
  );
}

export default memo(Education);
