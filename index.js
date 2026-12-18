document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.getElementById("sidebar");
  const toggleBtn = document.getElementById("sidebarToggle");
  const navItems = document.querySelectorAll(".nav-item");
  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener("click", () => {
      sidebar.classList.toggle("collapsed");
    });
  }
  navItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();

      const targetId = item.getAttribute("data-section");
      navItems.forEach((nav) => nav.classList.remove("active"));
      item.classList.add("active");
      if (targetId) {
        sections.forEach((section) => {
          if (section.id === targetId) {
            section.classList.add("active");
          } else {
            section.classList.remove("active");
          }
        });
      }
    });
  });
});

