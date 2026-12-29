"use client";

import { useEffect, useRef, type FormEvent } from 'react';
import { useForm } from '@formspree/react';
import { useLanguage } from '@/contexts/LanguageContext';

// Chrome ignores "off" for saved addresses, but shows no suggestion for a value it
// does not know. The fields have no name either, so browsers keep no typing history.
const NO_AUTOFILL = 'contact-form';

const Contact = () => {
  const [state, handleSubmit] = useForm("xayrwkrn");
  const formRef = useRef<HTMLFormElement | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);
  const { t } = useLanguage();

  useEffect(() => {
    if (state.succeeded) {
      formRef.current?.reset();
    }
  }, [state.succeeded, state.result]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const data = new FormData();
    data.append('name', nameRef.current?.value ?? '');
    data.append('email', emailRef.current?.value ?? '');
    data.append('message', messageRef.current?.value ?? '');

    handleSubmit(data);
  };

  return (
    <section id="contact" className="contact">
      <div className="contact__content">
        <h2 className="section-title">{t('contact.title')}</h2>

        <div className="contact__columns">
          <div className="contact__socials">
            <a
              href="https://www.linkedin.com/in/tom-buathier/"
              className="link"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/BuathierTom"
              className="link"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>

          <form className="contact__form" ref={formRef} onSubmit={onSubmit} autoComplete="off">
            <div className="contact__row">
              <label className="contact__field">
                {t('contact.nameLabel')}
                <input
                  type="text"
                  ref={nameRef}
                  autoComplete={NO_AUTOFILL}
                  placeholder={t('contact.namePlaceholder')}
                  required
                />
              </label>
              <label className="contact__field">
                {t('contact.emailLabel')}
                <input
                  type="email"
                  ref={emailRef}
                  autoComplete={NO_AUTOFILL}
                  placeholder={t('contact.emailPlaceholder')}
                  required
                />
              </label>
            </div>

            <label className="contact__field">
              {t('contact.messageLabel')}
              <textarea
                ref={messageRef}
                autoComplete={NO_AUTOFILL}
                rows={6}
                placeholder={t('contact.messagePlaceholder')}
                required
              />
            </label>

            <div className="contact__submit">
              <button type="submit" className="btn btn--ochre" disabled={state.submitting}>
                {state.submitting ? t('contact.submitting') : t('contact.submit')}
              </button>
              <p role="status" className="contact__status">
                {!state.submitting && state.succeeded && t('contact.success')}
                {!state.submitting && state.errors && t('contact.error')}
              </p>
            </div>
          </form>
        </div>

        <footer className="contact__footer">
          <span>Tom Buathier, {new Date().getFullYear()}</span>
          <a href="#home" className="link">{t('footer.backToTop')}</a>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
