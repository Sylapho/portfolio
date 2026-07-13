import { useEffect, useState } from 'react';

export const sectionIds = ['accueil', 'projets', 'experiences', 'competences', 'contact'] as const;

export type SectionId = (typeof sectionIds)[number];

const isSectionId = (value: string): value is SectionId => sectionIds.includes(value as SectionId);

export function useActiveSection(): SectionId {
  const [activeSection, setActiveSection] = useState<SectionId>(() => {
    const initialHash = window.location.hash.slice(1);
    return isSectionId(initialHash) ? initialHash : 'accueil';
  });

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

        if (visibleEntry && isSectionId(visibleEntry.target.id)) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: '-18% 0px -62% 0px',
        threshold: [0, 0.2, 0.5, 0.8, 1],
      },
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return activeSection;
}
