/* Vídeo promocional de Fotarto en el inicio, justo debajo del banner del Funko.
   Se inserta solo cuando la pestaña "Fotarto" está en pantalla (el banner existe). */
(function () {
  var css = '' +
    '.fotarto-video{margin:0 0 3rem;border:2px solid #00E5FF;border-radius:1rem;overflow:hidden;background:#0B0C10;box-shadow:0 0 24px rgba(0,229,255,.25)}' +
    '.fotarto-video-cab{display:flex;align-items:center;justify-content:space-between;gap:.75rem;padding:.9rem 1.1rem;flex-wrap:wrap}' +
    '.fotarto-video-tit{margin:0;font-family:"Playfair Display",serif;font-weight:700;font-size:1.25rem;color:#00E5FF;text-transform:uppercase;letter-spacing:.04em}' +
    '.fotarto-video-btn{cursor:pointer;border:0;border-radius:9999px;padding:.5rem 1rem;background:#00E5FF;color:#0B0C10;font:700 .85rem Montserrat,sans-serif}' +
    '.fotarto-video-btn:hover{background:#fff}' +
    '.fotarto-video video{display:block;width:100%;aspect-ratio:16/9;background:#000}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  function pantallaCompleta(v) {
    var f = v.requestFullscreen || v.webkitRequestFullscreen || v.msRequestFullscreen;
    if (f) { f.call(v); } else if (v.webkitEnterFullscreen) { v.webkitEnterFullscreen(); }
  }

  function crear() {
    var s = document.createElement('section');
    s.className = 'fotarto-video';
    s.setAttribute('data-fotarto-video', '');
    s.setAttribute('aria-label', 'Vídeo promocional de Fotarto');
    s.innerHTML = '<div class="fotarto-video-cab"><h2 class="fotarto-video-tit">Mira el anuncio de Fotarto</h2>' +
      '<button type="button" class="fotarto-video-btn" aria-label="Ver el vídeo a pantalla completa">⛶ Pantalla completa</button></div>' +
      '<video controls playsinline preload="metadata" poster="assets/video/fotarto-comercial-poster.jpg">' +
      '<source src="assets/video/fotarto-comercial.mp4" type="video/mp4">Tu navegador no puede reproducir este vídeo.</video>';
    var v = s.querySelector('video');
    s.querySelector('button').addEventListener('click', function () { pantallaCompleta(v); });
    return s;
  }

  function colocar() {
    var banner = document.querySelector('button[aria-label^="Novedad"]');
    if (!banner || !banner.parentNode) return;
    var sig = banner.nextElementSibling;
    if (sig && sig.hasAttribute('data-fotarto-video')) return;
    banner.parentNode.insertBefore(crear(), banner.nextSibling);
  }

  new MutationObserver(colocar).observe(document.documentElement, { childList: true, subtree: true });
  colocar();
})();
