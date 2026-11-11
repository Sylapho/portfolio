/** Marque dans le sommaire la section en cours de lecture (aria-current="location"). */
export function initTableOfContents(): void {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('.toc a[href^="#"]')];
  if (links.length === 0 || !('IntersectionObserver' in window)) return;

  const byId = new Map(links.map((link) => [link.hash.slice(1), link]));
  const visible = new Set<string>();

  const update = (): void => {
    // La première section visible dans l'ordre du document gagne.
    const active = links.find((link) => visible.has(link.hash.slice(1)));
    for (const link of links) {
      if (link === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      }
      update();
    },
    { rootMargin: '-20% 0px -55% 0px' },
  );

  for (const id of byId.keys()) {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  }
}
