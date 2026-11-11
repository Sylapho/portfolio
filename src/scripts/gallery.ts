/**
 * Visionneuse de captures : sans JavaScript, toutes les captures restent visibles en grille.
 * Avec JavaScript, une seule capture est affichée et des vignettes permettent d'en changer
 * (boutons à bascule, flèches gauche/droite).
 */
export function initGallery(): void {
  for (const root of document.querySelectorAll<HTMLElement>('[data-gallery]')) {
    const slides = [...root.querySelectorAll<HTMLElement>('[data-slide]')];
    const thumbs = [...root.querySelectorAll<HTMLButtonElement>('[data-thumb]')];
    if (slides.length < 2 || thumbs.length !== slides.length) continue;

    const show = (index: number, focus = false): void => {
      slides.forEach((slide, i) => {
        slide.hidden = i !== index;
      });
      thumbs.forEach((thumb, i) => {
        thumb.setAttribute('aria-pressed', String(i === index));
      });
      if (focus) thumbs[index]?.focus();
    };

    thumbs.forEach((thumb, index) => {
      thumb.addEventListener('click', () => show(index));
      thumb.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
        event.preventDefault();
        const step = event.key === 'ArrowRight' ? 1 : -1;
        show((index + step + thumbs.length) % thumbs.length, true);
      });
    });

    root.dataset.enhanced = 'true';
    show(0);
  }
}
