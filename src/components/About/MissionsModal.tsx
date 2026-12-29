"use client";

import type { Mission } from './data';
import { ExternalLink } from '@/components/ExternalLink';
import { Modal } from '@/components/Modal';
import { useLanguage } from '@/contexts/LanguageContext';

type MissionsModalProps = {
  stepKey: string;
  missions: Mission[];
  onClose: () => void;
};

const MissionsModal = ({ stepKey, missions, onClose }: MissionsModalProps) => {
  const { t } = useLanguage();

  return (
    <Modal titleId="missions-modal-title" onClose={onClose}>
      <div className="missions__header">
        <p className="missions__date">{t(`${stepKey}.date`)}</p>
        <h2 id="missions-modal-title" className="missions__title">{t(`${stepKey}.missionsTitle`)}</h2>
        <p className="missions__role">{t(`${stepKey}.title`)}</p>
      </div>

      <ul className="missions__list">
        {missions.map(({ key, stack, links }) => (
          <li className="missions__item" key={key}>
            <h3>{t(`${key}.title`)}</h3>
            <p>{t(`${key}.text`)}</p>
            {links && (
              <p className="missions__links">
                {links.map(({ href, label }) => (
                  <ExternalLink href={href} key={href}>{label}</ExternalLink>
                ))}
              </p>
            )}
            <p className="missions__stack">{stack.join(', ')}</p>
          </li>
        ))}
      </ul>
    </Modal>
  );
};

export default MissionsModal;
