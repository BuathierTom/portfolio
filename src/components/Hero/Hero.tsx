"use client";

import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="hero">
      <Image
        className="hero__portrait"
        src="/img/home/portrait.webp"
        alt={t('home.portraitAlt')}
        width={1600}
        height={1284}
        sizes="(max-width: 740px) 414px, 56vw"
        preload
      />

      <div className="hero__content">
        <div className="hero__intro">
          <p className="hero__role">{t('home.role')}</p>
          <p className="hero__text">{t('home.intro')}</p>
          <a href="#projects" className="btn btn--ink hero__button">
            {t('home.projectsButton')}
          </a>
        </div>

        <h1 className="hero__name">
          Tom <br />
          Buathier
        </h1>
      </div>
    </section>
  );
};

export default Hero;
