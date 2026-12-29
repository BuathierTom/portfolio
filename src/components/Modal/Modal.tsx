"use client";

import { useEffect, useRef, type ReactNode } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

type ModalProps = {
  titleId: string;
  onClose: () => void;
  children: ReactNode;
};

const Modal = ({ titleId, onClose, children }: ModalProps) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const handleClose = () => {
    dialogRef.current?.close();
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <div className="modal__panel">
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
        {children}
      </div>
    </dialog>
  );
};

export default Modal;
