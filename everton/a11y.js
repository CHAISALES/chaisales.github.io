/* Painel de acessibilidade removido em 17/12/2026: fica só o VLibras (gov.br).
   Este arquivo apaga escolhas antigas salvas no aparelho, para ninguém ficar preso num modo sem o botão. */
(function () {
  try { localStorage.removeItem('everton-ax'); } catch (e) {}
  var r = document.documentElement;
  r.className = r.className.split(/\s+/).filter(function (c) { return c.indexOf('ax-') !== 0; }).join(' ');
  r.style.zoom = '';
})();
