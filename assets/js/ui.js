// sidebar toggle
(function () {
  const sidebar = document.getElementById("sidebar");
  const toggle = document.getElementById("sidebarToggle");

  if (sidebar && toggle) {
    toggle.addEventListener("click", () => {
      sidebar.classList.toggle("sidebar--open");
    });
  }

  // simple modal handler
  document.addEventListener("click", (e) => {
    const openTarget = e.target.closest("[data-open-modal]");
    const closeTarget = e.target.closest("[data-close-modal]");

    if (openTarget) {
      const id = openTarget.getAttribute("data-open-modal");
      const modal = document.getElementById(id);
      if (modal) modal.classList.add("modal--open");
    }

    if (closeTarget) {
      const modal = closeTarget.closest(".modal");
      if (modal) modal.classList.remove("modal--open");
    }
  });
})();
