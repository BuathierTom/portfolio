"use client";

import { useLanguage } from '@/contexts/LanguageContext';

const About = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="about">
      <h2 className="section-title">{t('about.title')}</h2>
      <div className="about__columns">
        <p className="about__lead">{t('about.lead')}</p>
        <div className="about__details">
          <p>{t('about.studies')}</p>
          <p>{t('about.approach')}</p>
        </div>
      </div>
    </section>
  );
};

export default About;
