/* Aviso de riesgos del juego para combinario.es (Resolución de la DGOJ de 18/09/2026, BOE-A-2026-20745).
   Igual que en la web del punto de venta y en la de SELAE: ventana centrada al entrar, uno de los
   3 mensajes aprobados (van rotando), «Solo para mayores de 18 años» y www.juegoseguro.es.
   Se cierra a los 5 segundos o con «Cerrar». Sale otra vez solo tras 2 horas sin actividad.
   Si está abierto el aviso de +18 (edad18.js), espera a que se cierre.
   Solo almacenamiento técnico del propio aviso (no son cookies de seguimiento). */
(function () {
  'use strict';
  var VISTO = 'combiDgojVisto';   // sessionStorage: hora de la última página vista
  var ROTA = 'combiDgoj';         // localStorage: qué mensaje toca
  var DOS_HORAS = 7200000;
  var MENSAJES = [
    'La ludopatía es un riesgo del juego',
    'La probabilidad de ser un jugador que pierde dinero es del 75 %',
    'Las pérdidas del total de jugadores superan en 4 veces sus ganancias'
  ];

  var ahora = Date.now(), toca = true;
  try {
    var v = parseInt(sessionStorage.getItem(VISTO), 10);
    if (v && ahora - v < DOS_HORAS) toca = false;
    sessionStorage.setItem(VISTO, String(ahora));
  } catch (e) { /* sin almacenamiento: se enseña en cada página */ }
  if (!toca) return;

  var n = 0;
  try { n = (parseInt(localStorage.getItem(ROTA), 10) || 0) % MENSAJES.length; localStorage.setItem(ROTA, String(n + 1)); } catch (e) {}

  function montar() {
    if (document.getElementById('jsdgoj')) return;
    var css = document.createElement('style');
    css.textContent =
      '#jsdgoj{position:fixed;inset:0;z-index:2147482000;display:grid;place-items:center;padding:16px;background:rgba(0,0,0,.45)}' +
      '#jsdgoj .m{box-sizing:border-box;background:#fff;color:#000;border:18px solid #000;outline:2px solid #fff;' +
      'width:min(92vw,520px);min-height:22vh;padding:14px 12px;text-align:center;' +
      'font-family:Helvetica,Arial,sans-serif;font-weight:700;display:flex;flex-direction:column;justify-content:center;gap:10px}' +
      '#jsdgoj .r{font-size:clamp(22px,6vw,34px);line-height:1.15;margin:0}' +
      '#jsdgoj .e,#jsdgoj .w{font-size:clamp(13px,3.6vw,20px);line-height:1.2;margin:0}' +
      '#jsdgoj .w a{color:#000}' +
      '#jsdgoj button{align-self:center;margin-top:6px;min-height:44px;padding:0 22px;border:2px solid #000;border-radius:10px;' +
      'background:#fff;color:#000;font:700 16px Helvetica,Arial,sans-serif;cursor:pointer}' +
      '#jsdgoj button:focus-visible{outline:3px solid #c9a227;outline-offset:2px}';
    document.head.appendChild(css);

    var caja = document.createElement('div');
    caja.id = 'jsdgoj';
    caja.setAttribute('role', 'dialog');
    caja.setAttribute('aria-label', 'Aviso sobre los riesgos del juego');
    caja.innerHTML =
      '<div class="m">' +
      '<p class="r">' + MENSAJES[n] + '</p>' +
      '<p class="e">Solo para mayores de 18 años</p>' +
      '<p class="w"><a href="https://www.juegoseguro.es" rel="noopener">www.juegoseguro.es</a></p>' +
      '<button type="button">Cerrar</button>' +
      '</div>';
    document.body.appendChild(caja);
    var t = setTimeout(cerrar, 5000);
    function cerrar() { clearTimeout(t); if (caja.parentNode) caja.remove(); }
    caja.querySelector('button').addEventListener('click', cerrar);
    caja.addEventListener('click', function (e) { if (e.target === caja) cerrar(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });
  }

  // Si está el aviso de +18, esperar a que se cierre para que los 5 segundos se vean de verdad
  function cuandoSePueda() {
    if (!document.getElementById('av18')) { montar(); return; }
    var mo = new MutationObserver(function () {
      if (!document.getElementById('av18')) { mo.disconnect(); montar(); }
    });
    mo.observe(document.body, { childList: true });
  }
  if (document.body) setTimeout(cuandoSePueda, 0);
  else document.addEventListener('DOMContentLoaded', function () { setTimeout(cuandoSePueda, 0); });
})();
