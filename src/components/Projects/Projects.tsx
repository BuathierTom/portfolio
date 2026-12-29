"use client";

import { Cards } from '@/components/Cards';
import { ExternalLink } from '@/components/ExternalLink';
import { useLanguage } from '@/contexts/LanguageContext';

const Projects = () => {
  const { t } = useLanguage();

  return (
    <section id="projects" className="projects">
      <div className="projects__content">
        <div className="projects__header">
          <h2 className="section-title">{t('projects.title')}</h2>
          <p className="projects__description">
            {t('projects.description')}{' '}
            <ExternalLink href="https://github.com/BuathierTom">Github</ExternalLink>.
          </p>
        </div>

        <Cards />
      </div>
    </section>
  );
};

export default Projects;
