"use client";

import { useEffect, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

const EMAIL = 'buathier_tom@orange.fr';
const FEEDBACK_DURATION = 2000;

type CopyStatus = 'idle' | 'copied' | 'failed';

const CopyEmail = () => {
  const [status, setStatus] = useState<CopyStatus>('idle');
  const { t } = useLanguage();

  useEffect(() => {
    if (status === 'idle') {
      return;
    }

    const timer = window.setTimeout(() => setStatus('idle'), FEEDBACK_DURATION);
    return () => window.clearTimeout(timer);
  }, [status]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <div className="copy-email">
      <a href={`mailto:${EMAIL}`} className="link">{EMAIL}</a>
      <button
        type="button"
        className="copy-email__button"
        aria-label={t('contact.copyEmail')}
        title={t('contact.copyEmail')}
        onClick={handleCopy}
      >
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {status === 'copied' ? (
            <path d="M4 10.5l4 4 8-9" />
          ) : (
            <path d="M9 7h6.5A1.5 1.5 0 0 1 17 8.5v7a1.5 1.5 0 0 1-1.5 1.5H9a1.5 1.5 0 0 1-1.5-1.5v-7A1.5 1.5 0 0 1 9 7zM4.5 12.5A1.5 1.5 0 0 1 3 11V4.5A1.5 1.5 0 0 1 4.5 3H11a1.5 1.5 0 0 1 1.5 1.5" />
          )}
        </svg>
      </button>
      <span role="status" className="copy-email__status">
        {status === 'copied' && t('contact.emailCopied')}
        {status === 'failed' && t('contact.emailCopyFailed')}
      </span>
    </div>
  );
};

export default CopyEmail;
