'use client';

import { useState } from 'react';
import Image from 'next/image';
import { LanguageSwitcher } from '@/components';
import { useLanguage } from '@/contexts/LanguageContext';

const NAV_ENTRIES = [
  { href: '#projects', labelKey: 'nav.projects' },
  { href: '#about', labelKey: 'nav.about' },
  { href: '#skills', labelKey: 'nav.skills' },
  { href: '#contact', labelKey: 'nav.contact' },
];

function Header() {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const { t } = useLanguage();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className="header"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          closeMenu();
        }
      }}
    >
      <div className="header__bar">
        <a href="#home" className="header__brand" onClick={closeMenu}>
          <Image src="/img/layout/logo.webp" alt="" width={34} height={34} />
          Tom Buathier
        </a>

        <nav
          id="main-nav"
          className={`header__nav${isMenuOpen ? ' header__nav--open' : ''}`}
          aria-label={t('nav.label')}
        >
          {NAV_ENTRIES.map(({ href, labelKey }) => (
            <a href={href} key={href} className="header__link" onClick={closeMenu}>
              {t(labelKey)}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <LanguageSwitcher />
          <button
            type="button"
            className="header__menu-button"
            aria-expanded={isMenuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            {t('nav.menu')}
          </button>
          <a href="#contact" className="btn btn--ochre header__cta" onClick={closeMenu}>
            {t('nav.contactMe')}
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
