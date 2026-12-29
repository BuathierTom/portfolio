"use client";

import { useState } from 'react';

import type { JourneyPath, JourneyStep } from './data';
import MissionsModal from './MissionsModal';
import { ExternalLink } from '@/components/ExternalLink';
import { useLanguage } from '@/contexts/LanguageContext';

type JourneyProps = {
  path: JourneyPath;
  theme: 'dark' | 'light';
};

const Journey = ({ path, theme }: JourneyProps) => {
  const [openStep, setOpenStep] = useState<JourneyStep | null>(null);
  const { t } = useLanguage();

  return (
    <article className={`journey journey--${theme}`}>
      <h3 className="journey__title">{t(`${path.key}.title`)}</h3>

      {path.places.map((place) => (
        <div className="journey__place" key={place.key}>
          <h4 className="journey__name">
            {place.link ? (
              <ExternalLink href={place.link}>{t(`${place.key}.name`)}</ExternalLink>
            ) : (
              t(`${place.key}.name`)
            )}
          </h4>

          <ol className="journey__steps">
            {place.steps.map((step) => {
              const { key, stack, missions, isCurrent } = step;

              return (
                <li className={`journey__step${isCurrent ? ' journey__step--current' : ''}`} key={key}>
                  <p className="journey__date">{t(`${key}.date`)}</p>
                  <h5 className="journey__role">{t(`${key}.title`)}</h5>
                  <div className="journey__text">
                    {t(`${key}.text`).split('\n').map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                  {stack && <p className="journey__stack">{stack.join(', ')}</p>}
                  {missions && (
                    <button
                      type="button"
                      className="btn btn--ochre journey__button"
                      aria-haspopup="dialog"
                      onClick={() => setOpenStep(step)}
                    >
                      {t('journey.missionsButton')}
                    </button>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      ))}

      {openStep?.missions && (
        <MissionsModal
          stepKey={openStep.key}
          missions={openStep.missions}
          onClose={() => setOpenStep(null)}
        />
      )}
    </article>
  );
};

export default Journey;
