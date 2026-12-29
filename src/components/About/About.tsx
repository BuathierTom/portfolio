"use client";

import Journey from './Journey';
import { educationPath, factKeys, workPath } from './data';
import { useLanguage } from '@/contexts/LanguageContext';

const About = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="about">
      <h2 className="section-title">{t('about.title')}</h2>
      <p className="about__lead">{t('about.lead')}</p>

      <dl className="about__facts">
        {factKeys.map((factKey) => (
          <div className="about__fact" key={factKey}>
            <dt>{t(`${factKey}.title`)}</dt>
            <dd>{t(`${factKey}.text`)}</dd>
          </div>
        ))}
      </dl>

      <div className="about__journeys">
        <Journey path={workPath} theme="dark" />
        <Journey path={educationPath} theme="light" />
      </div>
    </section>
  );
};

export default About;
