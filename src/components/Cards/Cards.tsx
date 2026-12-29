"use client";

import { useState } from 'react';
import Image from 'next/image';

import projects, { type ProjectCard } from './data';
import CardModal from './CardModal';
import { useLanguage } from '@/contexts/LanguageContext';

const CardsComponent = () => {
  const [activeProject, setActiveProject] = useState<ProjectCard | null>(null);
  const { t } = useLanguage();

  return (
    <>
      <div className="cards">
        {projects.map((project) => (
          <article className={`card card--${project.theme}`} key={project.id}>
            <div className="card__stage">
              {project.shots.map(({ src, altKey, width, height }, index) => (
                <Image
                  key={src}
                  className={`card__shot ${index === 0 ? 'card__shot--front' : 'card__shot--back'}`}
                  src={src}
                  alt={t(altKey)}
                  width={width}
                  height={height}
                  sizes="(max-width: 900px) 90vw, 45vw"
                />
              ))}
            </div>

            <div className="card__body">
              <p className="card__date">{t(project.dateKey)}</p>
              <h3 className="card__title">{t(project.titleKey)}</h3>
              <p className="card__description">{t(project.descriptionKey)}</p>
              <div className="card__footer">
                <p className="card__stack">{project.stack.join(', ')}</p>
                <button
                  type="button"
                  className={`btn ${project.theme === 'dark' ? 'btn--ochre' : 'btn--ink'} card__button`}
                  aria-haspopup="dialog"
                  aria-label={`${t('cards.details')} - ${t(project.titleKey)}`}
                  onClick={() => setActiveProject(project)}
                >
                  {t('cards.details')}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {activeProject && (
        <CardModal
          key={activeProject.id}
          project={activeProject}
          onClose={() => setActiveProject((current) => (current === activeProject ? null : current))}
        />
      )}
    </>
  );
};

export default CardsComponent;
