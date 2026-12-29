"use client";

import { useLanguage } from '@/contexts/LanguageContext';

type ExternalLinkProps = {
  href: string;
  className?: string;
  children: string;
};

const ExternalLink = ({ href, className = 'link', children }: ExternalLinkProps) => {
  const { t } = useLanguage();

  const lastSpace = children.lastIndexOf(' ') + 1;

  return (
    <a
      href={href}
      className={`${className} external-link`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span>
        {children.slice(0, lastSpace)}
        <span className="external-link__end">
          {children.slice(lastSpace)}
          <svg
            className="external-link__arrow"
            aria-hidden="true"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 10L10 2M3.5 2H10v6.5" />
          </svg>
        </span>
      </span>
      <span className="visually-hidden"> {t('cards.newTab')}</span>
    </a>
  );
};

export default ExternalLink;
