(() => {
  const raiz = document.documentElement;
  const noche = matchMedia('(prefers-color-scheme: dark)');
  let elegido = null;
  try { elegido = localStorage.getItem('tema'); } catch {}

  const poner = (tema) => {
    raiz.dataset.bsTheme = tema;
    const oscuro = tema === 'dark';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', oscuro ? '#1c1520' : '#fff6ee');
    const boton = document.querySelector('.boton-tema');
    if (!boton) return;
    boton.setAttribute('aria-label', oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    boton.firstElementChild.className = oscuro ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
  };
  const actual = () => elegido || (noche.matches ? 'dark' : 'light');

  poner(actual());
  noche.addEventListener('change', () => poner(actual()));
  document.addEventListener('DOMContentLoaded', () => {
    poner(actual());
    document.querySelector('.boton-tema')?.addEventListener('click', () => {
      elegido = raiz.dataset.bsTheme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('tema', elegido); } catch {}
      poner(elegido);
    });
  });
})();
