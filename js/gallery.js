(() => {
  const groups = [...document.querySelectorAll(".collection-group")];
  const filters = [...document.querySelectorAll(".filter-button")];
  filters.forEach(button => button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    filters.forEach(b => { const active = b === button; b.classList.toggle("active", active); b.setAttribute("aria-pressed", String(active)); });
    groups.forEach(group => { group.hidden = selected !== "all" && group.dataset.category !== selected; });
  }));

  const modal = document.getElementById("lightbox");
  if (!modal) return;
  const modalImage = modal.querySelector(".lightbox-image");
  const caption = modal.querySelector(".lightbox-caption");
  const items = [...document.querySelectorAll(".gallery-item")];
  let currentIndex = 0;
  const visibleItems = () => items.filter(item => !item.closest(".collection-group").hidden);
  function show(index) {
    const list = visibleItems();
    if (!list.length) return;
    currentIndex = (index + list.length) % list.length;
    const item = list[currentIndex];
    modalImage.src = item.dataset.full;
    modalImage.alt = item.dataset.alt || "Enlarged clothing design";
    caption.textContent = item.dataset.alt || "";
  }
  function open(item) {
    const list = visibleItems();
    show(list.indexOf(item));
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modal.querySelector(".lightbox-close").focus();
  }
  function close() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    modalImage.src = "";
  }
  items.forEach(item => item.addEventListener("click", () => open(item)));
  modal.querySelector(".lightbox-close").addEventListener("click", close);
  modal.querySelector(".lightbox-prev").addEventListener("click", () => show(currentIndex - 1));
  modal.querySelector(".lightbox-next").addEventListener("click", () => show(currentIndex + 1));
  modal.addEventListener("click", e => { if (e.target === modal) close(); });
  document.addEventListener("keydown", e => {
    if (!modal.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(currentIndex - 1);
    if (e.key === "ArrowRight") show(currentIndex + 1);
  });
})();