/* Coruja Criativa Tech · v2 (17/12/2026): o painel flutuante de acessibilidade saiu do site.
   Este arquivo só limpa escolhas antigas salvas no aparelho, para ninguém ficar preso num modo
   (alto contraste, zoom etc.) sem o botão para desligar. Libras (VLibras), teclado e leitores de tela seguem valendo. */
(function () {
  try { localStorage.removeItem('coruja-ax'); } catch (e) {}
  var r = document.documentElement;
  r.className = r.className.split(/\s+/).filter(function (c) { return c.indexOf('ax-') !== 0; }).join(' ');
  r.style.zoom = '';
})();
