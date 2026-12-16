(() => {
  const shell = document.querySelector("[data-game-shell]");
  const toolbar = shell.querySelector("[data-game-toolbar]");
  const button = shell.querySelector("[data-fullscreen-toggle]");
  const hint = shell.querySelector("[data-orientation-hint]");
  const pageElements = Array.from(shell.parentElement.children).filter(element => element !== shell && !element.inert);
  let expandedInPage = false;
  let changing = false;

  function render() {
    const expanded = expandedInPage || document.fullscreenElement === shell;
    document.documentElement.classList.toggle("game-view-expanded", expanded);
    shell.classList.toggle("is-expanded", expanded);
    pageElements.forEach(element => { element.inert = expanded; });
    const chinese = document.documentElement.lang.startsWith("zh");
    button.textContent = chinese ? (expanded ? "退出全屏" : "全屏") : (expanded ? "Exit fullscreen" : "Fullscreen");
    button.setAttribute("aria-expanded", String(expanded));
    hint.textContent = chinese ? "横屏游玩，画面更大" : "Turn your phone sideways for a larger view.";
  }

  async function toggle() {
    if (changing) return;
    changing = true;
    try {
      if (document.fullscreenElement === shell) {
        await document.exitFullscreen();
      } else if (expandedInPage) {
        expandedInPage = false;
      } else if (document.fullscreenEnabled && shell.requestFullscreen) {
        try {
          await shell.requestFullscreen();
        } catch {
          expandedInPage = true;
        }
      } else {
        expandedInPage = true;
      }
    } finally {
      changing = false;
      render();
    }
  }

  document.addEventListener("fullscreenchange", render);
  window.addEventListener("keydown", event => {
    if (event.key === "Escape" && expandedInPage && !event.defaultPrevented) {
      expandedInPage = false;
      render();
      button.focus({preventScroll: true});
    }
  });
  new MutationObserver(render).observe(document.documentElement, {attributeFilter: ["lang"]});
  button.addEventListener("click", () => { toggle().catch(render); });
  render();
  toolbar.hidden = false;
})();
