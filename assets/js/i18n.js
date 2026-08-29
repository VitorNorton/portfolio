/**
 * Motor de internacionalização do portfólio.
 *
 * Carregue SEMPRE no <head>, depois de translations.js e depois dos CSS:
 *   <script src="assets/js/translations.js"></script>
 *   <script src="assets/js/i18n.js"></script>
 *
 * Marcação suportada no HTML:
 *   data-i18n="chave.aninhada"            -> substitui o textContent
 *   data-i18n-html="chave"                -> substitui o innerHTML (use p/ <br>, <span>)
 *   data-i18n-attr="placeholder:chave"    -> substitui atributos (separe vários com ;)
 *   data-i18n-page="projects"             -> no <body>, define qual bloco meta.* usar
 *
 * Ordem de prioridade do idioma: ?lang= > localStorage > idioma do navegador.
 */
(function () {
  "use strict";

  var SUPPORTED = ["pt", "en"];
  var FALLBACK = "pt";
  var STORAGE_KEY = "vn-lang";
  var HTML_LANG = { pt: "pt-BR", en: "en" };
  var PENDING_CLASS = "i18n-pending";
  var PENDING_TIMEOUT = 2000;

  var root = document.documentElement;
  var current = FALLBACK;

  /* --------------------------------------------------------------- */
  /* Helpers                                                          */
  /* --------------------------------------------------------------- */

  function isSupported(code) {
    return SUPPORTED.indexOf(code) !== -1;
  }

  function readStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (err) {
      return null; // modo privado / cookies bloqueados
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (err) {
      /* ignora silenciosamente */
    }
  }

  function queryLang() {
    var match = /[?&]lang=([^&#]*)/.exec(window.location.search);
    return match ? decodeURIComponent(match[1]).toLowerCase() : null;
  }

  function detect() {
    var fromUrl = queryLang();
    if (isSupported(fromUrl)) return fromUrl;

    var saved = readStorage(STORAGE_KEY);
    if (isSupported(saved)) return saved;

    var list = navigator.languages || [navigator.language || ""];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).toLowerCase();
      if (code.indexOf("pt") === 0) return "pt";
      if (code.indexOf("en") === 0) return "en";
    }
    // Navegador em qualquer outro idioma: inglês atende mais gente que português.
    return "en";
  }

  /** Resolve "a.b.c" no dicionário do idioma, com fallback para o PT. */
  function lookup(key, lang) {
    var dicts = window.I18N || {};
    var parts = String(key).split(".");
    var langs = lang === FALLBACK ? [lang] : [lang, FALLBACK];

    for (var l = 0; l < langs.length; l++) {
      var node = dicts[langs[l]];
      var ok = true;
      for (var p = 0; p < parts.length && node != null; p++) {
        node = node[parts[p]];
      }
      if (node == null) ok = false;
      if (ok) return node;
    }
    return null;
  }

  /* --------------------------------------------------------------- */
  /* Aplicação das traduções                                          */
  /* --------------------------------------------------------------- */

  function applyText(scope) {
    var nodes = scope.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var value = lookup(nodes[i].getAttribute("data-i18n"), current);
      if (typeof value === "string") nodes[i].textContent = value;
    }
  }

  function applyHtml(scope) {
    var nodes = scope.querySelectorAll("[data-i18n-html]");
    for (var i = 0; i < nodes.length; i++) {
      var value = lookup(nodes[i].getAttribute("data-i18n-html"), current);
      if (typeof value === "string") nodes[i].innerHTML = value;
    }
  }

  function applyAttrs(scope) {
    var nodes = scope.querySelectorAll("[data-i18n-attr]");
    for (var i = 0; i < nodes.length; i++) {
      var pairs = nodes[i].getAttribute("data-i18n-attr").split(";");
      for (var p = 0; p < pairs.length; p++) {
        var pair = pairs[p].trim();
        if (!pair) continue;
        var sep = pair.indexOf(":");
        if (sep === -1) continue;
        var attr = pair.slice(0, sep).trim();
        var value = lookup(pair.slice(sep + 1).trim(), current);
        if (typeof value === "string") nodes[i].setAttribute(attr, value);
      }
    }
  }

  function applyMeta() {
    var page = document.body && document.body.getAttribute("data-i18n-page");
    if (!page) return;

    var title = lookup("meta." + page + ".title", current);
    if (typeof title === "string") document.title = title;

    var desc = lookup("meta." + page + ".description", current);
    var tag = document.querySelector('meta[name="description"]');
    if (typeof desc === "string" && tag) tag.setAttribute("content", desc);
  }

  function syncSwitcher() {
    var buttons = document.querySelectorAll("[data-lang]");
    for (var i = 0; i < buttons.length; i++) {
      var active = buttons[i].getAttribute("data-lang") === current;
      buttons[i].classList.toggle("active", active);
      if (active) buttons[i].setAttribute("aria-current", "true");
      else buttons[i].removeAttribute("aria-current");
    }
  }

  function translate() {
    applyText(document);
    applyHtml(document);
    applyAttrs(document);
    applyMeta();
    syncSwitcher();
    root.classList.remove(PENDING_CLASS);
  }

  /* --------------------------------------------------------------- */
  /* API pública                                                      */
  /* --------------------------------------------------------------- */

  var api = {
    /** Código do idioma ativo ("pt" | "en"). */
    get current() {
      return current;
    },

    /** Lê uma chave do dicionário ativo. Aceita strings, arrays e objetos. */
    t: function (key, fallback) {
      var value = lookup(key, current);
      return value == null ? (fallback === undefined ? key : fallback) : value;
    },

    /** Troca o idioma, re-traduz a página e avisa quem estiver ouvindo. */
    set: function (lang) {
      if (!isSupported(lang) || lang === current) return;
      current = lang;
      writeStorage(STORAGE_KEY, lang);
      root.setAttribute("lang", HTML_LANG[lang]);

      // Mantém o link compartilhável coerente com o que está na tela.
      if (window.history && window.history.replaceState) {
        var url = new URL(window.location.href);
        url.searchParams.set("lang", lang);
        window.history.replaceState({}, "", url.toString());
      }

      translate();
      document.dispatchEvent(
        new CustomEvent("i18n:change", { detail: { lang: lang } })
      );
    },
  };

  window.i18n = api;

  /* --------------------------------------------------------------- */
  /* Boot                                                             */
  /* --------------------------------------------------------------- */

  current = detect();
  root.setAttribute("lang", HTML_LANG[current]);

  // O HTML é escrito em PT. Em qualquer outro idioma escondemos o body até a
  // tradução ser aplicada, para não exibir o texto errado por um instante.
  // O timeout é uma trava de segurança: se algo falhar, o conteúdo aparece.
  if (current !== FALLBACK) {
    root.classList.add(PENDING_CLASS);
    window.setTimeout(function () {
      root.classList.remove(PENDING_CLASS);
    }, PENDING_TIMEOUT);
  }

  /* --------------------------------------------------------------- */
  /* Dropdown do seletor                                              */
  /* --------------------------------------------------------------- */

  function initDropdown() {
    var dropdown = document.querySelector(".lang-dropdown");
    if (!dropdown) return;

    var trigger = dropdown.querySelector(".lang-current");

    function close(refocus) {
      if (!dropdown.classList.contains("open")) return;
      dropdown.classList.remove("open");
      if (trigger) {
        trigger.setAttribute("aria-expanded", "false");
        if (refocus) trigger.focus();
      }
    }

    function open() {
      dropdown.classList.add("open");
      if (trigger) trigger.setAttribute("aria-expanded", "true");
    }

    if (trigger) {
      trigger.addEventListener("click", function (event) {
        event.stopPropagation();
        if (dropdown.classList.contains("open")) close(false);
        else open();
      });

      // Seta para baixo abre o painel e leva o foco para a primeira opção.
      trigger.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowDown") return;
        event.preventDefault();
        open();
        var first = dropdown.querySelector(".lang-option");
        if (first) first.focus();
      });
    }

    // Clique fora e Escape fecham o painel.
    document.addEventListener("click", function (event) {
      if (!dropdown.contains(event.target)) close(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") close(true);
    });

    return close;
  }

  document.addEventListener("DOMContentLoaded", function () {
    translate();

    var closeDropdown = initDropdown();

    document.addEventListener("click", function (event) {
      var button = event.target.closest("[data-lang]");
      if (!button) return;
      event.preventDefault();
      api.set(button.getAttribute("data-lang"));
      if (closeDropdown) closeDropdown(true);
    });
  });
})();
