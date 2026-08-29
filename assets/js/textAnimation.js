document.addEventListener("DOMContentLoaded", function () {
  const typedTextSpan = document.querySelector(".texto-animado");
  // O script é carregado em páginas que não têm o elemento (sobre, serviços...).
  if (!typedTextSpan) return;

  const fallbackWords = ["Freelancer", "Criativo", "Web", "Empreendedor", "SEO"];
  const typingDelay = 100;
  const erasingDelay = 150;
  const newTextDelay = 1000;

  let textArray = fallbackWords;
  let textArrayIndex = 0;
  let charIndex = 0;
  let timer = null;

  function words() {
    const fromI18n = window.i18n && window.i18n.t("home.typedWords", null);
    return Array.isArray(fromI18n) && fromI18n.length
      ? fromI18n
      : fallbackWords;
  }

  function schedule(fn, delay) {
    timer = setTimeout(fn, delay);
  }

  function type() {
    if (charIndex < textArray[textArrayIndex].length) {
      typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
      charIndex++;
      schedule(type, typingDelay);
    } else {
      schedule(erase, newTextDelay);
    }
  }

  function erase() {
    if (charIndex > 0) {
      typedTextSpan.textContent = textArray[textArrayIndex].substring(
        0,
        charIndex - 1
      );
      charIndex--;
      schedule(erase, erasingDelay);
    } else {
      textArrayIndex = (textArrayIndex + 1) % textArray.length;
      schedule(type, typingDelay + 500);
    }
  }

  function start() {
    clearTimeout(timer);
    textArray = words();
    textArrayIndex = 0;
    typedTextSpan.textContent = textArray[textArrayIndex];
    charIndex = textArray[textArrayIndex].length;
    schedule(erase, newTextDelay);
  }

  // Ao trocar de idioma, reinicia o ciclo com as palavras traduzidas.
  document.addEventListener("i18n:change", start);

  start();
});
