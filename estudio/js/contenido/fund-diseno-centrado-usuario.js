/* ============================================================
   Fundamentos · Diseño
   Tema-enlace: Diseño centrado en el usuario → abre el kit de
   Diseño Centrado en el Humano (proyecto aparte, desplegado en
   Vercel). El menú abre el enlace directamente; esta lección es
   respaldo. Bilingüe (ES/EN): lee irvin.lang, igual que app.js.
   ============================================================ */
(function () {
  "use strict";
  var E = window.EST, h = E.h, cog = E.cog;
  var ENLACE = "https://humancentereddesign.vercel.app";

  var LANG = "es";
  try { LANG = localStorage.getItem("irvin.lang") === "en" ? "en" : "es"; } catch (e) {}
  var L = function (es, en) { return LANG === "en" ? en : es; };

  function leccion(cont) {
    cog.prosa(cont,
      "<h2>" + L("Diseño centrado en el usuario", "User-centered design") + "</h2>" +
      "<p>" + L(
        "Resolver desde las necesidades reales de las personas, no desde la tecnología disponible. Es el marco que va del humano hacia la interfaz: HCD → diseño centrado en el usuario → UX/UI, movido por el design thinking.",
        "Solving from people’s real needs, not from the available technology. It’s the frame that moves from the human toward the interface: HCD → user-centered design → UX/UI, driven by design thinking."
      ) + "</p>" +
      "<p>" + L(
        "El kit es a la vez material de estudio y herramientas vivas: cada una explica su método y te deja capturar datos reales con tu equipo (mapa de empatía, aterrizar el reto, investigación de usuarios, riesgo). Vive en su propia página.",
        "The kit is both study material and live tools: each one explains its method and lets you capture real data with your team (empathy map, framing the challenge, user research, risk). It lives on its own page."
      ) + "</p>");
    cont.append(h("div", { class: "cog-launch-wrap" },
      h("a", { class: "cog-launch", href: ENLACE, target: "_blank", rel: "noopener" },
        h("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", html: '<path d="M7 17 17 7M9 7h8v8"/>' }),
        L("Abrir el kit de Diseño Centrado en el Humano", "Open the Human-Centered Design kit"))));
    cog.nota(cont,
      L("El kit se abre en una pestaña nueva, con su propia estética.",
        "The kit opens in a new tab, with its own look and feel."),
      "var(--azul)");
  }

  E.registrar({
    id: "fund-diseno-centrado-usuario",
    grupo: "fund-diseno",
    lenguaje: "fund",
    orden: 20,
    titulo: L("Diseño centrado en el usuario", "User-centered design"),
    sub: L("Del humano hacia la interfaz", "From the human to the interface"),
    resumen: L(
      "El marco que parte de las necesidades reales de las personas: HCD, diseño centrado en el usuario, UX/UI y design thinking. Kit con herramientas vivas (empatía, aterrizar el reto, investigación de usuarios, riesgo) en su propia página.",
      "The frame that starts from people’s real needs: HCD, user-centered design, UX/UI and design thinking. A kit with live tools (empathy, framing the challenge, user research, risk) on its own page."),
    enlace: ENLACE,
    pestanas: {
      leccion: { titulo: L("Lección", "Lesson"), render: function (cont) { leccion(cont); } }
    }
  });
})();
