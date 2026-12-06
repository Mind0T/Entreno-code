/* ============================================================
   Fundamentos · Diseño
   Heurísticas de usabilidad — las 10 de Jakob Nielsen
   Usability heuristics — Jakob Nielsen’s 10.
   Bilingüe (ES/EN): lee el idioma de irvin.lang, igual que app.js.
   Pieza central: 10 demos SVG con icono que alternan ❌/✅,
   un índice visual, la curva de evaluadores y un quiz.
   ============================================================ */
(function () {
  "use strict";
  var E = window.EST, cog = E.cog, ui = E.ui, h = E.h;
  var AZ = "var(--azul)", MO = "var(--morado)", VE = "var(--verde)", AM = "var(--ambar)", RO = "var(--rojo)";

  /* idioma activo (mismo criterio que app.js; la página recarga al cambiarlo) */
  var LANG = "es";
  try { LANG = localStorage.getItem("irvin.lang") === "en" ? "en" : "es"; } catch (e) {}
  var L = function (es, en) { return LANG === "en" ? en : es; };

  /* ---------- estilos propios del módulo (una sola vez) ---------- */
  function inyectarEstilos() {
    if (document.getElementById("hn-estilos")) return;
    var css =
      '.hn-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(272px,1fr));gap:16px;margin:18px 0}' +
      '.hn-card{position:relative;border:1px solid var(--linea);border-radius:16px;padding:16px 16px 14px;background:var(--papel2);' +
      'box-shadow:var(--sombra);overflow:hidden}' +
      '.hn-card::before{content:"";position:absolute;inset:0 auto 0 0;width:4px;background:var(--c,var(--azul));opacity:.85}' +
      '.hn-top{display:flex;align-items:flex-start;gap:11px;margin-bottom:10px}' +
      '.hn-badge{flex:0 0 auto;width:38px;height:38px;border-radius:11px;display:grid;place-items:center;color:#0A0A0A;' +
      'background:var(--c,var(--azul));box-shadow:0 0 16px -5px var(--c,var(--azul))}' +
      '.hn-badge svg{width:20px;height:20px}' +
      '.hn-h{display:inline-block;font-family:var(--f-mono,monospace);font-size:11px;font-weight:700;letter-spacing:.04em;' +
      'color:var(--c,var(--azul));opacity:.9;margin:1px 0 2px}' +
      '.hn-tit{font-weight:700;font-size:15px;line-height:1.24;margin:0 0 3px}' +
      '.hn-regla{font-size:12.5px;line-height:1.4;opacity:.72;margin:0}' +
      '.hn-stage{border:1px solid var(--linea);border-radius:12px;background:var(--papel);padding:10px;margin:4px 0 10px}' +
      '.hn-stage svg{display:block;width:100%;height:auto}' +
      '.hn-seg{display:inline-flex;border:1px solid var(--linea);border-radius:999px;overflow:hidden;font-size:12px}' +
      '.hn-seg button{appearance:none;border:0;background:transparent;color:inherit;padding:5px 12px;cursor:pointer;font:inherit;' +
      'display:flex;align-items:center;gap:5px;opacity:.6;transition:opacity .15s,background .15s}' +
      '.hn-seg button+button{border-left:1px solid var(--linea)}' +
      '.hn-seg button[aria-pressed="true"]{opacity:1;font-weight:600}' +
      '.hn-seg button.mal[aria-pressed="true"]{background:var(--rojo-bg);color:var(--rojo)}' +
      '.hn-seg button.bien[aria-pressed="true"]{background:var(--verde-bg);color:var(--verde)}' +
      '.hn-cap{font-size:12px;line-height:1.4;margin:8px 0 0;min-height:2.6em}' +
      '.hn-cap b{color:var(--c,var(--azul))}' +
      /* índice visual */
      '.hn-index{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 2px}' +
      '.hn-chip{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--linea);border-radius:999px;' +
      'padding:5px 13px 5px 5px;font-size:12.5px;background:var(--papel2)}' +
      '.hn-chip .ci{flex:0 0 auto;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;color:#0A0A0A;background:var(--c)}' +
      '.hn-chip .ci svg{width:14px;height:14px}.hn-chip .cn{font-family:var(--f-mono,monospace);font-weight:700;opacity:.55;font-size:11px}' +
      '.hn-chip b{color:var(--c);font-weight:600}' +
      /* animaciones SVG */
      '@keyframes hnFill{from{width:0}to{width:var(--w,70%)}}' +
      '@keyframes hnPop{0%{transform:scale(0);opacity:0}60%{transform:scale(1.18)}100%{transform:scale(1);opacity:1}}' +
      '@keyframes hnDraw{to{stroke-dashoffset:0}}' +
      '@keyframes hnShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}' +
      '@keyframes hnBlink{0%,100%{opacity:.25}50%{opacity:1}}' +
      '@keyframes hnSlideIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}' +
      '.hn-fill{animation:hnFill 1.1s cubic-bezier(.2,.8,.2,1) both}' +
      '.hn-pop{transform-box:fill-box;transform-origin:center;animation:hnPop .5s cubic-bezier(.2,1.4,.4,1) .25s both}' +
      '.hn-draw{stroke-dasharray:120;stroke-dashoffset:120;animation:hnDraw 1s ease-out .2s forwards}' +
      '.hn-shake{transform-box:fill-box;transform-origin:center;animation:hnShake .5s ease-in-out .15s 2}' +
      '.hn-blink{animation:hnBlink 1.3s ease-in-out infinite}' +
      '.hn-in{animation:hnSlideIn .45s ease-out both}' +
      '.hn-curva .pt{transform-box:fill-box;transform-origin:center;animation:hnPop .4s cubic-bezier(.2,1.4,.4,1) both}' +
      '@media (prefers-reduced-motion: reduce){' +
      '.hn-fill,.hn-pop,.hn-draw,.hn-shake,.hn-blink,.hn-in,.hn-curva .pt{animation:none!important;stroke-dashoffset:0!important;' +
      'opacity:1!important;width:var(--w,70%)!important}}';
    document.head.appendChild(h("style", { id: "hn-estilos", html: css }));
  }

  /* ---------- mini-icono (24x24, trazo) ---------- */
  function ico(inner) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
  }
  var ICONOS = {
    1: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    2: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
    3: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-4"/>',
    4: '<rect x="3" y="4.5" width="18" height="6" rx="2"/><rect x="3" y="13.5" width="18" height="6" rx="2"/>',
    5: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-4.5"/>',
    6: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.1"/><circle cx="4.5" cy="12" r="1.1"/><circle cx="4.5" cy="18" r="1.1"/>',
    7: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    8: '<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',
    9: '<path d="M12 3 2 20h20z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.6" r=".8" fill="currentColor" stroke="none"/>',
    10: '<circle cx="12" cy="12" r="9"/><path d="M9.3 9.2a2.8 2.8 0 0 1 5 1.3c0 1.8-2.3 2.2-2.3 3.6"/><circle cx="12" cy="17.4" r=".8" fill="currentColor" stroke="none"/>'
  };

  /* ---------- tarjeta-demo interactiva (❌ problema / ✅ solución) ---------- */
  function demo(d) {
    var art = h("article", { class: "hn-card", style: { "--c": d.color } });
    art.append(h("div", { class: "hn-top" },
      h("span", { class: "hn-badge", "aria-hidden": "true", html: ico(ICONOS[d.n]) }),
      h("div", {},
        h("span", { class: "hn-h" }, "H" + d.n),
        h("h4", { class: "hn-tit" }, d.titulo),
        h("p", { class: "hn-regla", html: d.regla }))));

    var stage = h("div", { class: "hn-stage" });
    var cap = h("p", { class: "hn-cap" });
    var seg = h("div", { class: "hn-seg", role: "group", "aria-label": L("Ver problema o solución", "Show problem or solution") });
    var bMal = h("button", { class: "mal", type: "button", "aria-pressed": "false" }, "✕ " + L("Problema", "Problem"));
    var bBien = h("button", { class: "bien", type: "button", "aria-pressed": "true" }, "✓ " + L("Solución", "Solution"));

    function pinta(estado) {
      var ok = estado === "bien";
      bBien.setAttribute("aria-pressed", String(ok));
      bMal.setAttribute("aria-pressed", String(!ok));
      E.vaciar(stage).append(h("div", { class: "hn-in", html: ok ? d.bien.svg : d.mal.svg }));
      E.vaciar(cap).append(h("span", { html: ok ? d.bien.txt : d.mal.txt }));
    }
    bMal.addEventListener("click", function () { pinta("mal"); });
    bBien.addEventListener("click", function () { pinta("bien"); });
    seg.append(bMal, bBien);

    art.append(stage, seg, cap);
    pinta("bien");
    return art;
  }

  function indiceVisual(cont, lista) {
    var box = h("div", { class: "hn-index" });
    lista.forEach(function (d) {
      box.append(h("span", { class: "hn-chip", style: { "--c": d.color } },
        h("span", { class: "ci", "aria-hidden": "true", html: ico(ICONOS[d.n]) }),
        h("span", { class: "cn" }, "H" + d.n), h("b", {}, d.corto)));
    });
    cont.append(box);
  }

  function demos(cont, lista) {
    var g = h("div", { class: "hn-grid" });
    lista.forEach(function (d) { g.append(demo(d)); });
    cont.append(g);
  }

  /* ---------- marco de "pantalla" para los demos ---------- */
  function pantalla(inner, vb) {
    return '<svg viewBox="' + (vb || "0 0 240 120") + '" role="img">' +
      '<rect x="6" y="6" width="228" height="108" rx="10" fill="var(--papel2)" stroke="var(--linea)"/>' +
      '<rect x="6" y="6" width="228" height="20" rx="10" fill="var(--papel)"/>' +
      '<circle cx="18" cy="16" r="2.5" fill="var(--rojo)" opacity=".7"/><circle cx="27" cy="16" r="2.5" fill="var(--ambar)" opacity=".7"/><circle cx="36" cy="16" r="2.5" fill="var(--verde)" opacity=".7"/>' +
      inner + '</svg>';
  }
  var TX = 'fill="currentColor"', MU = 'fill="currentColor" opacity=".6"';

  /* =================== LAS 10 HEURÍSTICAS =================== */
  var H10 = [
    { n: 1, color: AZ, corto: L("Visibilidad", "Visibility"),
      titulo: L("Visibilidad del estado del sistema", "Visibility of system status"),
      regla: L("Siempre informa qué está pasando, con feedback a tiempo.", "Always keep users informed with timely feedback."),
      mal: { txt: L("Das clic en <b>Enviar</b> y la pantalla no reacciona: no sabes si funcionó, falló o debes esperar.", "You click <b>Send</b> and nothing reacts: you can’t tell if it worked, failed, or is loading."),
        svg: pantalla('<rect x="150" y="54" width="60" height="22" rx="6" fill="var(--rojo-bg)" stroke="var(--rojo)" class="hn-shake"/><text x="180" y="69" text-anchor="middle" font-size="11" fill="var(--rojo)">' + L("Enviar", "Send") + '</text><text x="30" y="98" font-size="10" ' + MU + '>' + L("…sin respuesta", "…no response") + '</text>') },
      bien: { txt: L("Una <b>barra de progreso</b> y un “Enviado ✓” confirman cada paso. Nunca te quedas a ciegas.", "A <b>progress bar</b> and a “Sent ✓” confirm each step. The user is never in the dark."),
        svg: pantalla('<rect x="30" y="52" width="180" height="12" rx="6" fill="var(--papel)" stroke="var(--linea)"/><rect x="30" y="52" height="12" rx="6" fill="var(--azul)" class="hn-fill" style="--w:160px"/><text x="30" y="84" font-size="11" fill="var(--verde)" class="hn-pop">' + L("Enviado ✓", "Sent ✓") + '</text>') } },

    { n: 2, color: VE, corto: L("Mundo real", "Real world"),
      titulo: L("Coincidencia con el mundo real", "Match between system and the real world"),
      regla: L("Habla el idioma del usuario; palabras e íconos que ya conoce.", "Speak the users' language; familiar words and icons."),
      mal: { txt: L("Jerga de máquina: <b>“Error 0x80070002”</b> no le dice nada a una persona normal.", "Machine jargon: <b>“Error 0x80070002”</b> means nothing to a regular person."),
        svg: pantalla('<text x="120" y="60" text-anchor="middle" font-size="13" fill="var(--rojo)" class="hn-blink">Error 0x80070002</text><text x="120" y="80" text-anchor="middle" font-size="10" ' + MU + '>EXCEPTION_CODE</text>') },
      bien: { txt: L("Lenguaje humano e íconos familiares: una <b>papelera</b> para borrar, un <b>carrito</b> para comprar.", "Human language and familiar icons: a <b>trash can</b> to delete, a <b>cart</b> to buy."),
        svg: pantalla('<g transform="translate(96,44)" class="hn-pop"><path d="M4 6h24l-2 30a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4z" fill="none" stroke="var(--verde)" stroke-width="2"/><path d="M0 6h32M12 6V2h8v4" fill="none" stroke="var(--verde)" stroke-width="2"/></g><text x="120" y="100" text-anchor="middle" font-size="10" ' + TX + '>' + L("Enviar a la papelera", "Move to trash") + '</text>') } },

    { n: 3, color: MO, corto: L("Control", "Control"),
      titulo: L("Control y libertad del usuario", "User control and freedom"),
      regla: L("Salidas de emergencia claras: deshacer, cancelar, volver.", "Clear emergency exits: undo, cancel, go back."),
      mal: { txt: L("Borraste algo por error y <b>no hay vuelta atrás</b>: la acción es definitiva y sin aviso.", "You deleted something by mistake and there’s <b>no way back</b>: the action is final, with no warning."),
        svg: pantalla('<text x="120" y="55" text-anchor="middle" font-size="11" ' + MU + '>' + L("Elemento eliminado", "Item deleted") + '</text><text x="120" y="80" text-anchor="middle" font-size="11" fill="var(--rojo)" class="hn-shake">' + L("sin forma de recuperarlo", "no way to recover it") + '</text>') },
      bien: { txt: L("Un aviso ofrece <b>Deshacer</b> al instante. El usuario siempre puede revertir.", "A toast offers <b>Undo</b> right away. The user can always revert."),
        svg: pantalla('<rect x="34" y="50" width="172" height="26" rx="8" fill="var(--papel)" stroke="var(--morado)" class="hn-in"/><text x="46" y="67" font-size="10" ' + TX + '>' + L("Archivado", "Archived") + '</text><text x="196" y="67" text-anchor="end" font-size="10" fill="var(--morado)" font-weight="700" class="hn-blink">' + L("Deshacer", "Undo") + '</text>') } },

    { n: 4, color: AM, corto: L("Consistencia", "Consistency"),
      titulo: L("Consistencia y estándares", "Consistency and standards"),
      regla: L("Las mismas palabras y acciones significan lo mismo en todo el producto.", "Same words and actions mean the same thing everywhere."),
      mal: { txt: L("La misma acción se llama <b>“Eliminar”</b> aquí y <b>“Borrar”</b> allá. El usuario duda si son lo mismo.", "The same action is <b>“Remove”</b> here and <b>“Delete”</b> there. The user wonders if they’re the same."),
        svg: pantalla('<rect x="22" y="48" width="86" height="40" rx="8" fill="none" stroke="var(--linea)"/><text x="65" y="72" text-anchor="middle" font-size="11" fill="var(--rojo)">' + L("Eliminar", "Remove") + '</text><rect x="132" y="48" width="86" height="40" rx="8" fill="none" stroke="var(--linea)"/><text x="175" y="72" text-anchor="middle" font-size="11" fill="var(--rojo)" class="hn-shake">' + L("Borrar", "Delete") + '</text>') },
      bien: { txt: L("Un solo término, <b>“Eliminar”</b>, en todas partes. Aprendes una vez y aplica siempre.", "One term, <b>“Delete”</b>, everywhere. Learn it once, it always applies."),
        svg: pantalla('<rect x="22" y="48" width="86" height="40" rx="8" fill="none" stroke="var(--ambar)"/><text x="65" y="72" text-anchor="middle" font-size="11" fill="var(--ambar)">' + L("Eliminar", "Delete") + '</text><rect x="132" y="48" width="86" height="40" rx="8" fill="none" stroke="var(--ambar)" class="hn-pop"/><text x="175" y="72" text-anchor="middle" font-size="11" fill="var(--ambar)">' + L("Eliminar", "Delete") + '</text>') } },

    { n: 5, color: RO, corto: L("Prevención", "Prevention"),
      titulo: L("Prevención de errores", "Error prevention"),
      regla: L("Mejor que un buen mensaje de error es un diseño que evita el error.", "Better than good error messages is a design that prevents errors."),
      mal: { txt: L("El botón <b>Enviar</b> está activo con el formulario incompleto: fallas y luego lees el error.", "<b>Send</b> is active with the form incomplete: you fail first, then read the error."),
        svg: pantalla('<rect x="30" y="40" width="120" height="16" rx="5" fill="var(--papel)" stroke="var(--rojo)"/><text x="36" y="51" font-size="9.5" fill="var(--rojo)">' + L("correo (vacío)", "email (empty)") + '</text><rect x="162" y="38" width="48" height="20" rx="6" fill="var(--rojo-bg)" stroke="var(--rojo)" class="hn-shake"/><text x="186" y="52" text-anchor="middle" font-size="10" fill="var(--rojo)">' + L("Enviar", "Send") + '</text>') },
      bien: { txt: L("<b>Enviar</b> permanece deshabilitado hasta que el campo es válido. El error nunca ocurre.", "<b>Send</b> stays disabled until the field is valid. The error never happens."),
        svg: pantalla('<rect x="30" y="40" width="120" height="16" rx="5" fill="var(--papel)" stroke="var(--verde)"/><text x="36" y="51" font-size="9.5" ' + TX + '>hola@mail.com ✓</text><rect x="162" y="38" width="48" height="20" rx="6" fill="var(--verde)" class="hn-pop"/><text x="186" y="52" text-anchor="middle" font-size="10" fill="#0A0A0A">' + L("Enviar", "Send") + '</text>') } },

    { n: 6, color: AZ, corto: L("Reconocer", "Recognition"),
      titulo: L("Reconocer antes que recordar", "Recognition rather than recall"),
      regla: L("Muestra las opciones a la vista; no obligues a memorizar.", "Make options visible; don’t force users to remember."),
      mal: { txt: L("Una línea vacía esperando un <b>comando que debes recordar</b> de memoria. Carga mental pura.", "An empty line waiting for a <b>command you must recall</b> from memory. Pure mental load."),
        svg: pantalla('<rect x="30" y="52" width="180" height="20" rx="5" fill="var(--papel)" stroke="var(--linea)"/><text x="38" y="66" font-size="11" fill="var(--rojo)" class="hn-blink">&gt; _</text><text x="38" y="92" font-size="9.5" ' + MU + '>' + L("¿cuál era el comando?", "what was the command?") + '</text>') },
      bien: { txt: L("Un <b>menú</b> con las acciones visibles: reconoces lo que buscas sin recordarlo.", "A <b>menu</b> with visible actions: you recognize what you need without recalling it."),
        svg: pantalla('<g class="hn-in"><rect x="60" y="34" width="120" height="16" rx="4" fill="var(--azul-bg)"/><text x="68" y="46" font-size="10" ' + TX + '>' + L("Nuevo archivo", "New file") + '</text><rect x="60" y="52" width="120" height="16" rx="4" fill="var(--papel)"/><text x="68" y="64" font-size="10" ' + TX + '>' + L("Abrir reciente", "Open recent") + '</text><rect x="60" y="70" width="120" height="16" rx="4" fill="var(--papel)"/><text x="68" y="82" font-size="10" ' + TX + '>' + L("Guardar como…", "Save as…") + '</text></g>') } },

    { n: 7, color: VE, corto: L("Flexibilidad", "Flexibility"),
      titulo: L("Flexibilidad y eficiencia", "Flexibility and efficiency of use"),
      regla: L("Atajos para expertos que no estorben al novato.", "Shortcuts for experts that don’t get in the novice’s way."),
      mal: { txt: L("Un único camino largo para todos: el experto repite los mismos clics una y otra vez.", "One long path for everyone: the expert repeats the same clicks over and over."),
        svg: pantalla('<g ' + MU + '><circle cx="40" cy="60" r="7"/><path d="M47 60h30" stroke="currentColor" fill="none"/><circle cx="90" cy="60" r="7"/><path d="M97 60h30" stroke="currentColor" fill="none"/><circle cx="140" cy="60" r="7"/><path d="M147 60h30" stroke="currentColor" fill="none"/><circle cx="190" cy="60" r="7"/></g><text x="120" y="95" text-anchor="middle" font-size="9.5" ' + MU + '>' + L("4 pasos, siempre", "4 steps, every time") + '</text>') },
      bien: { txt: L("Un <b>atajo de teclado</b> (⌘K) hace en un gesto lo que al novato le toma varios clics.", "A <b>keyboard shortcut</b> (⌘K) does in one gesture what takes the novice several clicks."),
        svg: pantalla('<rect x="70" y="48" width="100" height="26" rx="7" fill="var(--papel)" stroke="var(--verde)" class="hn-pop"/><text x="120" y="65" text-anchor="middle" font-size="12" fill="var(--verde)" font-weight="700">⌘ K</text><text x="120" y="94" text-anchor="middle" font-size="9.5" ' + TX + '>' + L("atajo directo", "direct shortcut") + '</text>') } },

    { n: 8, color: MO, corto: L("Minimalismo", "Minimalism"),
      titulo: L("Diseño estético y minimalista", "Aesthetic and minimalist design"),
      regla: L("Muestra solo lo relevante; cada extra compite con lo importante.", "Show only what’s relevant; each extra competes with what matters."),
      mal: { txt: L("Pantalla <b>saturada</b> de banners y avisos: lo importante se pierde entre el ruido.", "A screen <b>cluttered</b> with banners and notices: what matters is lost in the noise."),
        svg: pantalla('<g class="hn-blink"><rect x="16" y="32" width="90" height="12" rx="3" fill="var(--rojo-bg)"/><rect x="112" y="32" width="112" height="12" rx="3" fill="var(--ambar-bg)"/><rect x="16" y="50" width="60" height="12" rx="3" fill="var(--morado-bg)"/><rect x="82" y="50" width="142" height="12" rx="3" fill="var(--azul-bg)"/><rect x="16" y="68" width="130" height="12" rx="3" fill="var(--rojo-bg)"/><rect x="152" y="68" width="72" height="12" rx="3" fill="var(--verde-bg)"/></g>') },
      bien: { txt: L("Una pantalla <b>limpia</b> con un solo llamado a la acción. La atención va a lo que importa.", "A <b>clean</b> screen with a single call to action. Attention goes where it matters."),
        svg: pantalla('<rect x="60" y="40" width="120" height="10" rx="3" fill="var(--papel)" stroke="var(--linea)"/><rect x="88" y="60" width="64" height="24" rx="8" fill="var(--morado)" class="hn-pop"/><text x="120" y="76" text-anchor="middle" font-size="10" fill="#0A0A0A">' + L("Continuar", "Continue") + '</text>') } },

    { n: 9, color: RO, corto: L("Recuperación", "Recovery"),
      titulo: L("Reconocer, diagnosticar y recuperarse de errores", "Help users recognize, diagnose, and recover from errors"),
      regla: L("Mensajes de error claros: qué pasó, por qué y cómo salir.", "Clear error messages: what happened, why, and how to fix it."),
      mal: { txt: L("<b>“Error 500”</b>: el usuario no sabe qué falló ni qué hacer con eso.", "<b>“Error 500”</b>: the user has no idea what broke or what to do."),
        svg: pantalla('<text x="120" y="58" text-anchor="middle" font-size="16" fill="var(--rojo)" class="hn-shake">Error 500</text><text x="120" y="80" text-anchor="middle" font-size="10" ' + MU + '>:(</text>') },
      bien: { txt: L("Lenguaje claro + la salida: <b>“El correo no es válido, falta el @. Revísalo.”</b>", "Clear language + the fix: <b>“Invalid email, the @ is missing. Please check it.”</b>"),
        svg: pantalla('<rect x="24" y="44" width="192" height="40" rx="9" fill="var(--rojo-bg)" stroke="var(--rojo)" class="hn-in"/><text x="36" y="62" font-size="10" ' + TX + '>' + L("El correo no es válido:", "Invalid email address:") + '</text><text x="36" y="76" font-size="10" fill="var(--rojo)">' + L("falta el “@”. Corrígelo ✎", "the “@” is missing. Fix it ✎") + '</text>') } },

    { n: 10, color: AM, corto: L("Ayuda", "Help"),
      titulo: L("Ayuda y documentación", "Help and documentation"),
      regla: L("Idealmente no haga falta; cuando sí, fácil de buscar y accionable.", "Ideally not needed; when it is, easy to search and actionable."),
      mal: { txt: L("Un <b>manual enorme</b> sin buscador: la respuesta está ahí, pero es imposible de encontrar.", "A <b>huge manual</b> with no search: the answer is there, but impossible to find."),
        svg: pantalla('<g ' + MU + '><rect x="30" y="34" width="180" height="6" rx="2" fill="currentColor"/><rect x="30" y="44" width="180" height="6" rx="2" fill="currentColor"/><rect x="30" y="54" width="180" height="6" rx="2" fill="currentColor"/><rect x="30" y="64" width="180" height="6" rx="2" fill="currentColor"/><rect x="30" y="74" width="140" height="6" rx="2" fill="currentColor"/></g><text x="120" y="98" text-anchor="middle" font-size="9.5" fill="var(--rojo)">' + L("300 páginas, sin buscador", "300 pages, no search") + '</text>') },
      bien: { txt: L("Una <b>ayuda buscable</b>: escribes tu duda y aparece el paso exacto que necesitas.", "<b>Searchable help</b>: you type your question and the exact step appears."),
        svg: pantalla('<rect x="40" y="40" width="160" height="22" rx="11" fill="var(--papel)" stroke="var(--ambar)"/><circle cx="56" cy="51" r="5" fill="none" stroke="var(--ambar)" stroke-width="1.6"/><path d="M60 55l4 4" stroke="var(--ambar)" stroke-width="1.6"/><text x="74" y="55" font-size="10" ' + TX + '>' + L("restablecer contraseña", "reset password") + '</text><rect x="40" y="68" width="160" height="16" rx="5" fill="var(--ambar-bg)" class="hn-pop"/><text x="48" y="80" font-size="9.5" ' + TX + '>' + L("→ Ajustes › Seguridad › Cambiar", "→ Settings › Security › Change") + '</text>') } }
  ];

  /* =================== SVGs de teoría =================== */
  var SVG_PUENTE =
    '<svg viewBox="0 0 580 180" role="img">' +
    '<defs><marker id="hnA" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0l6 3-6 3z" fill="var(--verde)"/></marker></defs>' +
    '<g text-anchor="middle">' +
    '<rect x="26" y="44" width="200" height="92" rx="14" fill="none" stroke="var(--azul)" stroke-width="2"/>' +
    '<text x="126" y="34" font-size="12" fill="var(--azul)" font-weight="700">' + L("ATAJO MENTAL", "MENTAL SHORTCUT") + '</text>' +
    '<text x="126" y="78" font-size="10.5" ' + TX + '>' + L("La mente decide rápido", "The mind decides fast") + '</text>' +
    '<text x="126" y="95" font-size="10.5" ' + TX + '>' + L("con reglas, no calculándolo todo", "with rules, not full calculation") + '</text>' +
    '<text x="126" y="118" font-size="9.5" ' + MU + '>Tversky &amp; Kahneman · ' + L("cognición", "cognition") + '</text>' +
    '<rect class="cog-pulse" x="354" y="44" width="200" height="92" rx="14" fill="none" stroke="var(--verde)" stroke-width="2"/>' +
    '<text x="454" y="34" font-size="12" fill="var(--verde)" font-weight="700">' + L("HEURÍSTICA DE USABILIDAD", "USABILITY HEURISTIC") + '</text>' +
    '<text x="454" y="78" font-size="10.5" ' + TX + '>' + L("Regla general y comprobada", "A general, proven rule") + '</text>' +
    '<text x="454" y="95" font-size="10.5" ' + TX + '>' + L("para detectar fallas de diseño", "to spot design problems") + '</text>' +
    '<text x="454" y="118" font-size="9.5" ' + MU + '>Nielsen · ' + L("evaluación UX", "UX evaluation") + '</text>' +
    '<path d="M226 90h128" stroke="var(--verde)" stroke-width="1.8" fill="none" marker-end="url(#hnA)"/>' +
    '<text x="290" y="80" font-size="10" fill="var(--verde)">' + L("misma idea", "same idea") + '</text>' +
    '<text x="290" y="156" font-size="9.5" ' + MU + '>' + L("La interfaz colabora con la mente en vez de pelearse con ella", "The interface works with the mind instead of fighting it") + '</text>' +
    '</g></svg>';

  function curvaEvaluadores() {
    var Lr = 0.31, x0 = 56, y0 = 150, W = 300, Hh = 110;
    var pts = [];
    for (var n = 0; n <= 7; n++) {
      var p = 1 - Math.pow(1 - Lr, n);
      pts.push([x0 + (n / 7) * W, y0 - p * Hh, n]);
    }
    var d = "M" + pts.map(function (q) { return q[0].toFixed(1) + " " + q[1].toFixed(1); }).join(" L");
    var circ = pts.map(function (q, i) {
      if (q[2] === 0) return "";
      var dest = (q[2] >= 3 && q[2] <= 5);
      var c = dest ? "var(--verde)" : "var(--azul)";
      return '<circle class="pt" style="animation-delay:' + (0.15 * i).toFixed(2) + 's" cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="' + (dest ? 5 : 3.6) + '" fill="' + c + '"' + (dest ? "" : ' opacity=".85"') + '/>';
    }).join("");
    var ejeX = "";
    for (var k = 1; k <= 7; k++) {
      var xx = x0 + (k / 7) * W;
      ejeX += '<text x="' + xx.toFixed(1) + '" y="166" text-anchor="middle" font-size="9" ' + MU + '>' + k + '</text>';
    }
    return '<svg class="hn-curva" viewBox="0 0 400 190" role="img">' +
      '<rect x="' + (x0 + (3 / 7) * W).toFixed(1) + '" y="34" width="' + ((2 / 7) * W).toFixed(1) + '" height="' + (y0 - 34) + '" fill="var(--verde-bg)"/>' +
      '<text x="' + (x0 + (4 / 7) * W).toFixed(1) + '" y="28" text-anchor="middle" font-size="10" fill="var(--verde)" font-weight="600">' + L("punto dulce: 3–5", "sweet spot: 3–5") + '</text>' +
      '<line x1="' + x0 + '" y1="34" x2="' + x0 + '" y2="' + y0 + '" stroke="var(--linea)"/>' +
      '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + (x0 + W) + '" y2="' + y0 + '" stroke="var(--linea)"/>' +
      '<text x="' + x0 + '" y="26" text-anchor="middle" font-size="9" ' + MU + '>' + L("% fallas", "% found") + '</text>' +
      '<path d="' + d + '" fill="none" stroke="var(--azul)" stroke-width="2.4" class="hn-draw" style="stroke-dasharray:420;stroke-dashoffset:420"/>' +
      circ + ejeX +
      '<text x="' + (x0 + W / 2).toFixed(1) + '" y="184" text-anchor="middle" font-size="9.5" ' + MU + '>' + L("número de evaluadores", "number of evaluators") + '</text>' +
      '</svg>';
  }

  /* =================== LECCIÓN =================== */
  function leccion(cont) {
    inyectarEstilos();

    cog.prosa(cont,
      '<h2>' + L("Heurísticas de usabilidad (Nielsen)", "Usability heuristics (Nielsen)") + '</h2>' +
      '<p>' + L(
        'Una <b>heurística</b> es un atajo: una regla práctica para decidir rápido y “suficientemente bien” sin analizarlo todo. Diseñar buenas interfaces usa la misma idea del otro lado: las <b>10 heurísticas de Jakob Nielsen</b> son reglas generales y comprobadas para <b>detectar problemas de usabilidad</b> sin probar la pantalla con decenas de usuarios. Aquí las recorres una por una, con demos que alternan <b>el problema y la solución</b>, y aprendes a correr una <b>evaluación heurística</b>.',
        'A <b>heuristic</b> is a shortcut: a rule of thumb to decide fast and “well enough” without analyzing everything. Good interface design uses the same idea from the other side: Jakob Nielsen’s <b>10 heuristics</b> are general, proven rules to <b>spot usability problems</b> without testing the screen on dozens of users. Here you walk through each one, with demos that toggle <b>problem and solution</b>, and learn to run a <b>heuristic evaluation</b>.') + '</p>');

    cog.epigrafe(cont,
      L("“Las heurísticas son reglas generales, no lineamientos de usabilidad específicos.”", "“The heuristics are broad rules of thumb, not specific usability guidelines.”"),
      "Jakob Nielsen · Nielsen Norman Group");

    /* 1 · del atajo mental a la regla */
    cog.prosa(cont, '<h3>' + L("1 · Del atajo mental a la regla de diseño", "1 · From mental shortcut to design rule") + '</h3>' +
      '<p>' + L(
        'El concepto nace en la <b>psicología cognitiva</b>. Para ahorrar energía, el cerebro usa <b>atajos mentales</b> al juzgar y decidir (por ejemplo, estimar qué tan probable es algo por lo fácil que es recordarlo). Son rápidos y útiles —aunque a veces nos engañan—. La idea clave: <b>no analizamos cada decisión desde cero, usamos reglas generales</b>.',
        'The concept comes from <b>cognitive psychology</b>. To save energy, the brain uses <b>mental shortcuts</b> when judging and deciding (for example, estimating how likely something is by how easily it comes to mind). They are fast and useful —though they can fool us—. The key idea: <b>we don\'t analyze every decision from scratch, we use general rules</b>.') + '</p>' +
      '<p>' + L(
        'En diseño pasa lo mismo, pero del lado de quien evalúa. Una <b>heurística de usabilidad</b> es una “regla de dedo”: orienta el juicio del experto para hallar dónde una interfaz se rompe. El mismo cerebro que usa atajos para decidir es el que va a usar tu interfaz.',
        'The same happens in design, but on the evaluator\'s side. A <b>usability heuristic</b> is a rule of thumb: it guides the expert\'s judgment to find where an interface breaks. The same brain that uses shortcuts to decide is the one that will use your interface.') + '</p>');
    cog.figura(cont, { color: VE, titulo: L("La misma idea, en la mente y en el diseño", "The same idea, in the mind and in design"), svg: SVG_PUENTE,
      pie: L(
        "El <b>atajo mental</b> (cognición) y la <b>heurística de usabilidad</b> (diseño) son la misma estrategia: decidir con reglas generales en vez de calcularlo todo. Por eso diseñamos con reglas que respetan cómo funciona la mente: que no la obliguen a recordar de más, que no la sorprendan y que perdonen el error.",
        "The <b>mental shortcut</b> (cognition) and the <b>usability heuristic</b> (design) are the same strategy: deciding with general rules instead of calculating everything. That’s why we design with rules that respect how the mind works: don’t overload memory, don’t surprise it, and forgive mistakes.") });
    cog.grid(cont, [
      { color: AZ, etiqueta: L("Cognición", "Cognition"), titulo: L("Atajo mental", "Mental shortcut"),
        cuerpo: L('Regla con la que la mente decide rápido bajo incertidumbre. Ahorra esfuerzo, pero puede producir <b>sesgos</b>. Lo estudiaron <b>Tversky y Kahneman</b>.', 'A rule the mind uses to decide fast under uncertainty. It saves effort, but can cause <b>biases</b>. Studied by <b>Tversky and Kahneman</b>.') },
      { color: VE, etiqueta: L("Diseño (UX)", "Design (UX)"), titulo: L("Heurística de usabilidad", "Usability heuristic"),
        cuerpo: L('Regla general y comprobada que un experto usa para <b>detectar problemas</b> en una interfaz sin reclutar usuarios. No es ley rígida ni métrica exacta: orienta el juicio.', 'A general, proven rule an expert uses to <b>spot problems</b> in an interface without recruiting users. Not a rigid law or exact metric: it guides judgment.') }
    ]);
    cog.nota(cont, L(
      'Esta distinción se trabaja a fondo en el módulo <b>“Heurísticas y la naturaleza de la inteligencia”</b> (bloque <i>Mente</i>): ahí la heurística es cómo <i>se decide</i>; aquí es cómo <i>se evalúa un diseño</i>.',
      'This distinction is explored in depth in the module <b>“Heuristics and the nature of intelligence”</b> (<i>Mind</i> block): there the heuristic is how <i>we decide</i>; here it is how <i>we evaluate a design</i>.'), MO);

    /* 2 · evaluación heurística */
    cog.prosa(cont, '<h3>' + L("2 · La evaluación heurística como método", "2 · Heuristic evaluation as a method") + '</h3>' +
      '<p>' + L(
        'La <b>evaluación heurística</b> (Nielsen y Molich, inicios de los 90) es una inspección: un grupo pequeño de evaluadores recorre la interfaz y la compara contra las 10 heurísticas, anotando dónde se rompe cada una. Sirve para encontrar problemas <b>rápido y barato</b>, ideal en etapas tempranas.',
        'The <b>heuristic evaluation</b> (Nielsen and Molich, early 90s) is an inspection: a small group of evaluators walks through the interface and checks it against the 10 heuristics, noting where each one breaks. It finds problems <b>fast and cheap</b>, ideal in early stages.') + '</p>');
    cog.figura(cont, { color: AZ, titulo: L("¿Cuántos evaluadores? El punto dulce es 3–5", "How many evaluators? The sweet spot is 3–5"), svg: curvaEvaluadores(),
      pie: L(
        "Un solo evaluador encuentra cerca de un tercio de los problemas; con <b>3 a 5</b> ya cubres la gran mayoría y sumar más deja de valer la pena. Por eso cada quien inspecciona <b>por su cuenta</b> primero y luego se juntan los hallazgos.",
        "A single evaluator finds about a third of the problems; with <b>3 to 5</b> you cover the large majority and adding more stops paying off. That’s why each person inspects <b>on their own</b> first, then findings are pooled.") });
    cog.prosa(cont, '<p>' + L("El método en cinco pasos:", "The method in five steps:") + '</p>' +
      '<ol class="prosa-ol">' +
      '<li>' + L("<b>Alcance:</b> qué pantallas o flujo se revisan y con qué tarea en mente.", "<b>Scope:</b> which screens or flow to review and with what task in mind.") + '</li>' +
      '<li>' + L("<b>Recorrido individual:</b> cada evaluador explora solo, al menos dos veces, y anota problemas.", "<b>Individual pass:</b> each evaluator explores alone, at least twice, noting problems.") + '</li>' +
      '<li>' + L("<b>Ligar a la heurística:</b> cada problema se asocia a la regla que incumple y se describe.", "<b>Link to the heuristic:</b> each problem is tied to the rule it breaks and described.") + '</li>' +
      '<li>' + L("<b>Puesta en común:</b> el grupo junta hallazgos y elimina duplicados.", "<b>Debrief:</b> the group pools findings and removes duplicates.") + '</li>' +
      '<li>' + L("<b>Severidad y prioridad:</b> se califica cada hallazgo y se decide qué arreglar primero.", "<b>Severity and priority:</b> each finding is rated and you decide what to fix first.") + '</li>' +
      '</ol>');
    cog.tabla(cont, {
      criterio: L("Escala de severidad (Nielsen)", "Severity scale (Nielsen)"),
      cols: [{ nombre: L("Nivel", "Level"), color: AZ }, { nombre: L("Qué significa", "What it means"), color: VE }],
      filas: [
        { k: "0", v: ["—", L("No es un problema de usabilidad", "Not a usability problem")] },
        { k: "1", v: [L("Cosmético", "Cosmetic"), L("Arreglar solo si sobra tiempo", "Fix only if there’s spare time")] },
        { k: "2", v: [L("Menor", "Minor"), L("Baja prioridad", "Low priority")] },
        { k: "3", v: [L("Mayor", "Major"), L("Importante, alta prioridad", "Important, high priority")] },
        { k: "4", v: [L("Catástrofe", "Catastrophe"), L("Obligatorio antes de lanzar", "Must fix before release")] }
      ]
    });
    cog.nota(cont, L(
      'La evaluación heurística <b>no reemplaza</b> probar con usuarios reales: detecta problemas <i>potenciales</i> según la experiencia del evaluador; el test con usuarios muestra lo que la gente <i>de verdad</i> hace. Lo ideal es combinarlas: heurística para limpiar, test para validar.',
      'Heuristic evaluation <b>does not replace</b> testing with real users: it detects <i>potential</i> problems based on the evaluator\'s experience; user testing shows what people <i>actually</i> do. Best to combine them: heuristics to clean up, testing to validate.'), AM);

    /* 3 · las 10 */
    cog.prosa(cont, '<h3>' + L("3 · Las 10 heurísticas, en acción", "3 · The 10 heuristics, in action") + '</h3>' +
      '<p>' + L(
        'Las publicó Jakob Nielsen en 1994 y siguen siendo el estándar. En cada tarjeta, alterna entre <b>✕ Problema</b> y <b>✓ Solución</b> para ver la regla en una pantalla real.',
        'Jakob Nielsen published them in 1994 and they are still the standard. On each card, toggle between <b>✕ Problem</b> and <b>✓ Solution</b> to see the rule on a real screen.') + '</p>');
    indiceVisual(cont, H10);
    demos(cont, H10);

    /* 4 · profundiza */
    cog.acordeon(cont, [
      { q: L("La 9 y la 10 no son lo mismo", "Heuristics 9 and 10 are not the same"),
        a: L('Se confunden seguido. La <b>9 (reconocer y recuperarse de errores)</b> es sobre el <b>mensaje cuando algo ya falló</b>: claro, humano y con la salida. La <b>10 (ayuda y documentación)</b> es el <b>material de apoyo</b> para aprender a usar el producto: idealmente innecesario, pero fácil de buscar cuando hace falta.',
          'They\'re often confused. <b>9 (recognize and recover from errors)</b> is about the <b>message when something already failed</b>: clear, human, with the way out. <b>10 (help and documentation)</b> is the <b>support material</b> to learn the product: ideally unnecessary, but easy to search when needed.') },
      { q: L("Errores comunes al aplicarlas", "Common mistakes when applying them"),
        a: L('Usarlas como lista de palomeo sin describir el problema ni dónde ocurre; confundir “no me gusta” con “es un problema de usabilidad” (la heurística es el <b>argumento</b>, no el gusto); evaluar en grupo desde el inicio en vez de individual; olvidar la <b>severidad</b> y querer arreglar todo por igual; y creer que sustituye las pruebas con usuarios.',
          'Using them as a checkbox list without describing the problem or where it happens; confusing “I don\'t like it” with “it\'s a usability problem” (the heuristic is the <b>argument</b>, not taste); evaluating as a group from the start instead of individually; forgetting <b>severity</b> and trying to fix everything equally; and believing it replaces user testing.') },
      { q: L("Prevención (5) vs. recuperación (9)", "Prevention (5) vs. recovery (9)"),
        a: L('Son el antes y el después del error. La <b>5</b> lo <b>evita</b> (desactivar “Enviar” hasta que el formulario sea válido). La <b>9</b> ayuda a <b>salir</b> cuando ya ocurrió (un mensaje claro que dice qué pasó y cómo arreglarlo). Un buen diseño hace ambas.',
          'They\'re the before and after of an error. <b>5</b> <b>prevents</b> it (disable “Send” until the form is valid). <b>9</b> helps you <b>get out</b> once it happened (a clear message saying what went wrong and how to fix it). Good design does both.') }
    ], L("Profundiza", "Go deeper"));

    /* 5 · distingue */
    cog.distingue(cont, {
      titulo: L("Distingue", "Tell them apart"),
      intro: L("¿Qué heurística se está rompiendo? Elige y revisa el porqué.", "Which heuristic is being broken? Choose and check why."),
      reactivos: [
        { p: L('Das clic en “Pagar” y la pantalla no muestra ninguna reacción durante varios segundos.', 'You click “Pay” and the screen shows no reaction for several seconds.'),
          opciones: [{ t: L("Visibilidad del estado del sistema", "Visibility of system status"), ok: true }, { t: L("Ayuda y documentación", "Help and documentation") }, { t: L("Consistencia y estándares", "Consistency and standards") }],
          porque: L("Falta <b>feedback</b>: el sistema no informa qué está pasando, así que el usuario queda a ciegas.", "Missing <b>feedback</b>: the system doesn’t say what’s happening, so the user is in the dark.") },
        { p: L('La misma acción se llama “Eliminar” en una pantalla y “Borrar” en otra.', 'The same action is called “Remove” on one screen and “Delete” on another.'),
          opciones: [{ t: L("Consistencia y estándares", "Consistency and standards"), ok: true }, { t: L("Prevención de errores", "Error prevention") }, { t: L("Flexibilidad y eficiencia", "Flexibility and efficiency") }],
          porque: L("Las mismas acciones deben usar <b>las mismas palabras</b> en todo el producto; si no, el usuario duda.", "The same actions should use <b>the same words</b> across the product; otherwise the user hesitates.") },
        { p: L('El formulario te deja enviar con un campo obligatorio vacío y recién entonces marca el error.', 'The form lets you submit with a required field empty and only then flags the error.'),
          opciones: [{ t: L("Prevención de errores", "Error prevention"), ok: true }, { t: L("Recuperarse de errores", "Recover from errors") }, { t: L("Reconocer antes que recordar", "Recognition rather than recall") }],
          porque: L("Lo ideal es <b>evitar</b> que el error ocurra (deshabilitar el botón), no solo avisar después.", "The ideal is to <b>prevent</b> the error (disable the button), not just warn afterward.") },
        { p: L('La app te muestra “Error 500” sin decir qué pasó ni qué hacer.', 'The app shows “Error 500” without saying what happened or what to do.'),
          opciones: [{ t: L("Reconocer, diagnosticar y recuperarse de errores", "Recognize, diagnose, and recover from errors"), ok: true }, { t: L("Diseño minimalista", "Minimalist design") }, { t: L("Control y libertad", "Control and freedom") }],
          porque: L("El mensaje debe estar en <b>lenguaje claro</b>, decir el problema y ofrecer la salida.", "The message should be in <b>clear language</b>, state the problem, and offer the way out.") }
      ]
    });
    cog.nota(cont, L(
      'Recorriste las 10 heurísticas y el método para aplicarlas. Pon a prueba lo aprendido en la pestaña <b>Quiz</b>.',
      'You went through the 10 heuristics and how to apply them. Test what you learned in the <b>Quiz</b> tab.'), MO);
    cog.refs(cont, REFS);
  }

  var REFS = [
    { t: "10 Usability Heuristics for User Interface Design", fuente: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/ten-usability-heuristics/", lang: "en" },
    { t: "How to Conduct a Heuristic Evaluation", fuente: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/", lang: "en" },
    { t: "Severity Ratings for Usability Problems", fuente: "Nielsen Norman Group", url: "https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/", lang: "en" },
    { t: L("Evaluación heurística", "Heuristic evaluation"), fuente: "Wikipedia", url: L("https://es.wikipedia.org/wiki/Evaluaci%C3%B3n_heur%C3%ADstica", "https://en.wikipedia.org/wiki/Heuristic_evaluation"), lang: LANG },
    { t: L("Heurística (psicología)", "Heuristic (psychology)"), fuente: "Wikipedia", url: L("https://es.wikipedia.org/wiki/Heur%C3%ADstica", "https://en.wikipedia.org/wiki/Heuristic_(psychology)"), lang: LANG }
  ];

  var QUIZ = LANG === "en" ? [
    { p: "What is a usability heuristic, in essence?", op: ["An exact performance metric", "A general, proven rule to spot design problems", "A rigid law with no exceptions", "A test with real users"], ok: 1, porque: "It’s a rule of thumb that guides an expert’s judgment to find usability flaws; not a metric or a rigid law." },
    { p: "According to Nielsen, how many evaluators should a heuristic evaluation use?", op: ["One is enough", "Between 3 and 5", "At least 20", "The more, the always better"], ok: 1, porque: "With 3 to 5 evaluators you find the large majority of problems; adding more stops being cost-effective." },
    { p: "Disabling the “Send” button until the form is valid is an example of…", op: ["Help and documentation", "Error prevention", "Flexibility and efficiency", "Visibility of status"], ok: 1, porque: "Error prevention: better than a good error message is a design that stops the error from happening." },
    { p: "Showing options in a visible menu, instead of asking users to recall a command, fulfills…", op: ["Recognition rather than recall", "Consistency and standards", "Control and freedom", "Minimalist design"], ok: 0, porque: "Recognition rather than recall: actions and options should be visible so users don’t rely on memory." },
    { p: "A clear error message that explains what happened and how to fix it corresponds to…", op: ["Error prevention", "Recognize, diagnose, and recover from errors", "Match with the real world", "Help and documentation"], ok: 1, porque: "It’s heuristic 9: once the error happened, the message should diagnose it and offer the way out." },
    { p: "What sets heuristic evaluation apart from user testing?", op: ["They’re identical", "Heuristics are done by experts inspecting; testing observes real users using the product", "Heuristics need more people", "Testing is useless in early stages"], ok: 1, porque: "Heuristics detect potential problems per experts; testing shows real behavior. They complement each other." }
  ] : [
    { p: "¿Qué es, en esencia, una heurística de usabilidad?", op: ["Una métrica exacta de rendimiento", "Una regla general y comprobada para detectar problemas de diseño", "Una ley rígida que no admite excepciones", "Un test con usuarios reales"], ok: 1, porque: "Es una “regla de dedo” que orienta el juicio del experto para hallar fallas de usabilidad; no es una métrica ni una ley rígida." },
    { p: "Según Nielsen, ¿cuántos evaluadores conviene usar en una evaluación heurística?", op: ["Uno basta", "Entre 3 y 5", "Al menos 20", "Cuantos más, siempre mejor"], ok: 1, porque: "Con 3 a 5 evaluadores se encuentra la gran mayoría de los problemas; sumar más deja de ser rentable." },
    { p: "Desactivar el botón “Enviar” hasta que el formulario sea válido es un ejemplo de…", op: ["Ayuda y documentación", "Prevención de errores", "Flexibilidad y eficiencia", "Visibilidad del estado"], ok: 1, porque: "Prevención de errores: mejor que un buen mensaje de error es un diseño que impide que el error ocurra." },
    { p: "Mostrar las opciones en un menú visible, en vez de pedir recordar un comando, cumple…", op: ["Reconocer antes que recordar", "Consistencia y estándares", "Control y libertad", "Diseño minimalista"], ok: 0, porque: "Reconocer antes que recordar: las acciones y opciones deben estar a la vista para no cargar la memoria del usuario." },
    { p: "Un mensaje de error en lenguaje claro que explica qué pasó y cómo salir corresponde a…", op: ["Prevención de errores", "Reconocer, diagnosticar y recuperarse de errores", "Coincidencia con el mundo real", "Ayuda y documentación"], ok: 1, porque: "Es la heurística 9: cuando el error ya ocurrió, el mensaje debe diagnosticarlo y ofrecer la salida." },
    { p: "¿Qué distingue la evaluación heurística del test con usuarios?", op: ["Son idénticas", "La heurística la hacen expertos inspeccionando; el test observa a usuarios reales usando el producto", "La heurística necesita más gente", "El test no sirve en etapas tempranas"], ok: 1, porque: "La heurística detecta problemas potenciales según expertos; el test muestra el comportamiento real. Se complementan." }
  ];

  /* pestaña de quiz con encabezado bilingüe (reutiliza ui.Quiz) */
  function pestanaQuizBilingue(id, preguntas) {
    return {
      titulo: "Quiz",
      render: function (cont) {
        cont.append(h("div", { class: "prosa" },
          h("h2", {}, L("Ponte a prueba", "Test yourself")),
          h("p", {}, L("Sin calificación ni prisa: elige una opción y te explico por qué. Tu mejor resultado se guarda en este navegador.",
            "No grades, no rush: pick an option and I’ll explain why. Your best score is saved in this browser."))));
        ui.Quiz(cont, id, preguntas);
      }
    };
  }

  E.registrar({
    id: "fund-diseno-heuristicas-nielsen",
    grupo: "fund-diseno",
    lenguaje: "fund",
    orden: 19,
    titulo: L("Heurísticas de usabilidad (Nielsen)", "Usability heuristics (Nielsen)"),
    sub: L("10 reglas para evaluar interfaces", "10 rules to evaluate interfaces"),
    resumen: L(
      "Qué es una heurística (del atajo mental cognitivo a la regla de diseño) y las 10 heurísticas de Jakob Nielsen con demos interactivos problema/solución. Incluye la evaluación heurística como método, el punto dulce de 3–5 evaluadores y la escala de severidad.",
      "What a heuristic is (from cognitive mental shortcut to design rule) and Jakob Nielsen’s 10 heuristics with interactive problem/solution demos. Includes heuristic evaluation as a method, the 3–5 evaluator sweet spot, and the severity scale."),
    chips: [{ k: L("Bloque", "Block"), v: L("Diseño", "Design") }, { k: L("Tipo", "Type"), v: L("UX · evaluación", "UX · evaluation") }],
    pestanas: {
      leccion: { titulo: L("Lección", "Lesson"), render: function (cont) { leccion(cont); } },
      quiz: pestanaQuizBilingue("fund-diseno-heuristicas-nielsen", QUIZ)
    }
  });
})();
