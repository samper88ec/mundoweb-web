// Mantiene una copia local de respaldo si el CDN no está disponible.
(() => {
  const loadScript = source => new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = source;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });

  const ensureGsap = async () => {
    try {
      if (!window.gsap) await loadScript("assets/js/gsap.min.js");
      if (!window.ScrollTrigger) await loadScript("assets/js/ScrollTrigger.min.js");
      window.dispatchEvent(new CustomEvent("mundoweb:gsap-ready"));
    } catch (error) {
      console.warn("Las animaciones avanzadas no pudieron iniciarse.", error);
    }
  };

  ensureGsap();
})();
