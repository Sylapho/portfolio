/**
 * Léger effet de profondeur : les calques de la scène suivent le pointeur selon leur data-depth.
 * Inactif sur écran tactile et quand l'utilisateur demande moins de mouvement.
 */
export function initParallax(): void {
  const stage = document.querySelector<HTMLElement>('[data-parallax]');
  if (!stage) return;

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!finePointer.matches || reducedMotion.matches) return;

  const layers = [...stage.querySelectorAll<HTMLElement>('[data-depth]')];
  let frame = 0;

  const move = (x: number, y: number): void => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      for (const layer of layers) {
        const depth = Number(layer.dataset.depth) || 0;
        layer.style.setProperty('--px', `${(x * depth).toFixed(1)}px`);
        layer.style.setProperty('--py', `${(y * depth).toFixed(1)}px`);
      }
    });
  };

  // Le pointeur est suivi sur toute la section du hero pour un effet ample mais doux.
  const area = stage.parentElement ?? stage;
  area.addEventListener('pointermove', (event) => {
    const rect = area.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    move(-x, -y);
  });
  area.addEventListener('pointerleave', () => move(0, 0));
}
