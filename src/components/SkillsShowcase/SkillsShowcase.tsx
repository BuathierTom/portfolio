"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { skillCategories } from "./data";

const SkillsShowcase = () => {
  const { t } = useLanguage();

  return (
    <section id="skills" className="skills">
      <h2 className="section-title skills__title">{t("skills.title")}</h2>

      <div className="skills__grid">
        {skillCategories.map((category) => (
          <article className="skills-card" key={category.key}>
            <h3 className="skills-card__title">{t(category.key)}</h3>
            <ul className="skills-card__items">
              {category.items.map(({ labelKey, Icon }) => (
                <li className="skills-card__item" key={labelKey}>
                  <span className="skills-card__icon" aria-hidden>
                    <Icon />
                  </span>
                  {t(labelKey)}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};

export default SkillsShowcase;
