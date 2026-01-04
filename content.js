// pozdrawiam pracownikow olx ktorzy caly czas zmieniaja
// w jaki sposob wyswietlana jest etykieta reklamy

document.addEventListener("adfound", (e) => {
  const parent = e.target.closest("[data-testid='l-card']");
  if (parent) {
    parent.style.display = "none";
  }
});

const script = document.createElement("script");
script.textContent = `
(${function () {
  const originalGetContext = HTMLCanvasElement.prototype.getContext;

  HTMLCanvasElement.prototype.getContext = function (type, ...args) {
    const ctx = originalGetContext.apply(this, [type, ...args]);

    if (!ctx || ctx.__isWrapped) return ctx;

    ctx.__isWrapped = true;
    const canvas = this;

    const adText = "WYRÓŻNIONE";

    const method = "fillText";
    const original = ctx[method];
    ctx[method] = function (...args) {
      for (const arg of args) {
        if (arg === adText) {
          canvas.dispatchEvent(new CustomEvent("adfound", { bubbles: true }));
        }
      }
      return original.apply(this, args);
    };

    return ctx;
  };
}})();
`;

(document.head || document.documentElement).appendChild(script);
script.remove();
