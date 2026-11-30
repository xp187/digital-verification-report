(() => {
  const dialog = document.createElement("dialog");
  dialog.className = "wave-zoom-dialog";
  dialog.setAttribute("aria-label", "放大查看波形");
  dialog.innerHTML = `<div class="wave-zoom-bar"><strong>波形放大查看</strong><button type="button" data-down aria-label="缩小">−</button><input type="range" min="100" max="400" step="25" value="100" aria-label="缩放比例"><button type="button" data-up aria-label="放大">+</button><output>100%</output><button type="button" data-close>关闭</button></div><div class="wave-zoom-area"><div class="wave-zoom-content"></div></div>`;
  document.body.append(dialog);
  const area = dialog.querySelector(".wave-zoom-area");
  const content = dialog.querySelector(".wave-zoom-content");
  const range = dialog.querySelector("input");
  const output = dialog.querySelector("output");
  function setZoom(value) {
    range.value = Math.max(100, Math.min(400, value));
    content.style.width = `${range.value}%`;
    output.textContent = `${range.value}%`;
  }
  range.addEventListener("input", () => setZoom(Number(range.value)));
  dialog.querySelector("[data-down]").addEventListener("click", () => setZoom(Number(range.value) - 25));
  dialog.querySelector("[data-up]").addEventListener("click", () => setZoom(Number(range.value) + 25));
  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  area.addEventListener("wheel", event => {
    if (!event.ctrlKey) return;
    event.preventDefault();
    setZoom(Number(range.value) + (event.deltaY < 0 ? 25 : -25));
  }, { passive: false });
  dialog.addEventListener("close", () => content.replaceChildren());
  document.addEventListener("click", event => {
    const button = event.target.closest(".wave-zoom-trigger");
    if (!button) return;
    const board = button.closest(".waveform-item").querySelector("[data-board]");
    const clone = board.cloneNode(true);
    clone.querySelector("[data-layer]").removeAttribute("tabindex");
    content.replaceChildren(clone);
    setZoom(100);
    area.scrollTop = 0;
    area.scrollLeft = 0;
    dialog.showModal();
  });
  function addButtons() {
    document.querySelectorAll(".waveform-head:not([data-zoom-ready])").forEach(header => {
      header.dataset.zoomReady = "true";
      const button = document.createElement("button");
      button.type = "button";
      button.className = "wave-zoom-trigger";
      button.textContent = "放大查看";
      header.insertBefore(button, header.querySelector(".delete-waveform"));
    });
  }
  new MutationObserver(addButtons).observe(document.querySelector("#caseList"), { childList: true, subtree: true });
  addButtons();
})();
