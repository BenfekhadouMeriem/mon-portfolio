import React from 'react';
import { useI18n } from '../../i18n/I18nProvider';
import backPic from '../assets/back.jpg';
import pcPic from '../assets/icons/pc.svg';
import phonePic from '../assets/icons/phone.svg';
import moPic from '../assets/icons/mo.svg';

const OFFERS = [
  { id: "web", icon: pcPic },
  { id: "mobile", icon: phonePic },
  { id: "api", icon: moPic },
];

export default function About() {
  const { t } = useI18n();

  return (
    <section id="about" className="about-section about-section--v2">
      <h2 className="about-title">{t('about.title')}</h2>
      <div className="about-content">
        <div className="profile-image-container">
          <div className="image-wrapper">
            <img src={backPic} alt="Meriem Benfekhadou" className="profile-image" loading="lazy" decoding="async" />
          </div>
        </div>
        <div className="about-text">
          <h3 className="name">{t('about.name')}</h3>
          <p className="description">
            {t('about.desc1')}
            <br />
            {t('about.desc2')}
          </p>

          <ul className="about-offers" aria-label={t('svc.title')}>
            {OFFERS.map((o) => (
              <li key={o.id} className="about-offer">
                <span className="about-offer-icon">
                  <img src={o.icon} alt="" aria-hidden="true" loading="lazy" decoding="async" />
                </span>
                <span className="about-offer-text">{t(`svc.${o.id}.title`)}</span>
              </li>
            ))}
          </ul>


          <a className="about-cta" href="#contact">{t('svc.cta')}</a>
        </div>
      </div>
    </section>
  );
}
