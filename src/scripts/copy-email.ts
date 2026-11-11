/** Bouton « Copier l'adresse » : affiché seulement si l'API presse-papiers est disponible. */
export function initCopyEmail(): void {
  const button = document.querySelector<HTMLButtonElement>('[data-copy-email]');
  const status = document.querySelector<HTMLElement>('.copy-status');
  const email = button?.dataset.copyEmail;
  if (!button || !status || !email || !navigator.clipboard) return;

  button.hidden = false;
  let timer: number | undefined;

  button.addEventListener('click', async () => {
    window.clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(email);
      status.textContent = 'Adresse copiée.';
    } catch {
      status.textContent = 'Copie impossible : sélectionnez l’adresse ci-dessus.';
    }
    timer = window.setTimeout(() => {
      status.textContent = '';
    }, 4000);
  });
}
