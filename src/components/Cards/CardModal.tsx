"use client";

import Image from 'next/image';

import type { ProjectCard } from './data';
import { ExternalLink } from '@/components/ExternalLink';
import { Modal } from '@/components/Modal';
import { useLanguage } from '@/contexts/LanguageContext';

type CardModalProps = {
  project: ProjectCard;
  onClose: () => void;
};

const CardModal = ({ project, onClose }: CardModalProps) => {
  const { t } = useLanguage();

  const links = [
    { href: project.link_site, labelKey: 'cards.viewLive' },
    { href: project.link_github, labelKey: 'cards.viewSource' },
    { href: project.link_modrinth, labelKey: 'cards.viewModrinth' },
  ];

  return (
    <Modal titleId="card-modal-title" onClose={onClose}>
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
                <ExternalLink
                  key={labelKey}
                  href={href}
                  className={`btn ${index === 0 ? 'btn--ochre' : 'btn--ink'}`}
                >
                  {t(labelKey)}
                </ExternalLink>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </Modal>
  );
};

export default CardModal;
