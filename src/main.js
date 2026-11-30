import "./styles.css";

const year = new Date().getFullYear();
document.querySelectorAll("[data-year]").forEach((node) => {
  node.textContent = String(year);
});

// Simple pagination for home list
const list = document.querySelector(".home-list");
const prev = document.querySelector("[data-page-prev]");
const next = document.querySelector("[data-page-next]");
const status = document.querySelector("[data-page-status]");
if (list && prev && next && status) {
  const rows = Array.from(list.querySelectorAll(".home-row"));
  const perPage = 4;
  let page = 1;
  const pages = Math.max(1, Math.ceil(rows.length / perPage));
  const render = () => {
    rows.forEach((row, i) => {
      const show = i >= (page - 1) * perPage && i < page * perPage;
      row.style.display = show ? "" : "none";
    });
    status.textContent = `Page ${page} of ${pages}`;
    prev.disabled = page <= 1;
    next.disabled = page >= pages;
  };
  prev.addEventListener("click", () => { if (page > 1) { page--; render(); } });
  next.addEventListener("click", () => { if (page < pages) { page++; render(); } });
  render();
}
