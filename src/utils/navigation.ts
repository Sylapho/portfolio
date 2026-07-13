export function navigateToSection(sectionId: string): void {
  const section = document.getElementById(sectionId);
  if (!section) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nextHash = `#${sectionId}`;

  if (window.location.hash !== nextHash) {
    window.history.pushState(null, '', nextHash);
  }

  section.focus({ preventScroll: true });
  section.scrollIntoView({
    behavior: reduceMotion ? 'auto' : 'smooth',
    block: 'start',
  });
}
