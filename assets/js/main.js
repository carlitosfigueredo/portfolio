// Portfolio - Carlos Figueredo
// Minimal vanilla JS — no dependencies

document.addEventListener('DOMContentLoaded', () => {
  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  if (sections.length && navLinks.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle(
                'active',
                link.getAttribute('href') === '#' + entry.target.id
              );
            });
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Add copy button to code blocks
  document.querySelectorAll('pre').forEach((block) => {
    const btn = document.createElement('button');
    btn.textContent = 'copiar';
    btn.className = 'copy-btn';
    btn.setAttribute('aria-label', 'Copiar codigo');
    btn.style.cssText = `
      position:absolute; top:0.75rem; right:0.75rem;
      background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.12);
      color:#8b949e; font-size:0.72rem; font-family:monospace;
      padding:0.25rem 0.6rem; border-radius:4px; cursor:pointer;
      transition:all 0.15s ease;
    `;
    btn.addEventListener('click', async () => {
      const code = block.querySelector('code')?.textContent ?? block.textContent;
      try {
        await navigator.clipboard.writeText(code);
        btn.textContent = 'copiado!';
        btn.style.color = '#56d364';
        setTimeout(() => { btn.textContent = 'copiar'; btn.style.color = '#8b949e'; }, 1500);
      } catch {}
    });
    block.style.position = 'relative';
    block.appendChild(btn);
  });
});
