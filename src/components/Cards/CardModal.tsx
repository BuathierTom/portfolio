"use client";

import { useEffect, useRef } from 'react';
import Image from 'next/image';

import type { ProjectCard } from './data';
import { useLanguage } from '@/contexts/LanguageContext';

type CardModalProps = {
  project: ProjectCard;
  onClose: () => void;
};

const CardModal = ({ project, onClose }: CardModalProps) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const { t } = useLanguage();

  // The native dialog handles Escape, the focus trap and giving the focus back.
  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  // The close event is asynchronous, so the state is also updated right away.
  const handleClose = () => {
    dialogRef.current?.close();
    onClose();
  };

  const links = [
    { href: project.link_site, labelKey: 'cards.viewLive' },
    { href: project.link_github, labelKey: 'cards.viewSource' },
    { href: project.link_modrinth, labelKey: 'cards.viewModrinth' },
  ];

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby="card-modal-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <div className="modal__panel">
        <div className={`modal__stage modal__stage--${project.theme}`}>
          <Image
            className="modal__shot"
            src={project.modalShot.src}
            alt=""
            width={project.modalShot.width}
            height={project.modalShot.height}
            sizes="(max-width: 1080px) 70vw, 740px"
          />
          <div className="modal__logo">
            <Image src={project.logo} alt="" width={148} height={148} />
          </div>
          <button
            type="button"
            className="modal__close"
            aria-label={t('cards.closeDialog')}
            onClick={handleClose}
          >
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M3 3l12 12M15 3L3 15" />
            </svg>
          </button>
        </div>

        <div className="modal__content">
          <p className="modal__date">{t(project.dateKey)}</p>
          <h2 id="card-modal-title" className="modal__title">{t(project.titleKey)}</h2>
          <p className="modal__description">{t(project.descriptionKey)}</p>

          <div className="modal__columns">
            <div className="modal__main">
              <h3 className="modal__subtitle">{t('cards.highlights')}</h3>
              <ul className="modal__highlights">
                {project.detailsKeys.map((detailKey) => (
                  <li className="modal__highlight" key={detailKey}>
                    <h4>{t(`${detailKey}.title`)}</h4>
                    <p>{t(`${detailKey}.text`)}</p>
                  </li>
                ))}
              </ul>
              <p className="modal__info">{t(project.additionalInfoKey)}</p>
            </div>

            <aside className="modal__aside">
              <div>
                <h3 className="modal__subtitle">{t('cards.techStack')}</h3>
                <ul className="modal__stack">
                  {project.stack.map((label) => (
                    <li key={label}>{label}</li>
                  ))}
                </ul>
              </div>

              <div className="modal__links">
                <h3 className="modal__subtitle">{t('cards.links')}</h3>
                {links.map(({ href, labelKey }, index) => href && (
                  <a
                    key={labelKey}
                    href={href}
                    className={`btn ${index === 0 ? 'btn--ochre' : 'btn--ink'}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t(labelKey)}
                  </a>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </dialog>
  );
};

export default CardModal;
