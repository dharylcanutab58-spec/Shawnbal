let currentPage = 0;
const totalPages = 4;

function updateView() {
  const pages = document.querySelector('.pages');
  pages.style.transform = `translateX(-${currentPage * 100}vw)`;
  document.getElementById('pageIndicator').textContent = `${currentPage + 1} / ${totalPages}`;
  document.querySelectorAll('.topnav nav a').forEach(a => {
    a.classList.toggle('active', Number(a.dataset.page) === currentPage);
  });
}

function goToPage(i) {
  currentPage = Math.max(0, Math.min(totalPages - 1, i));
  updateView();
}

function nextPage() { goToPage((currentPage + 1) % totalPages); }
function prevPage() { goToPage((currentPage - 1 + totalPages) % totalPages); }

document.addEventListener('DOMContentLoaded', () => {
  // nav link clicks
  document.querySelectorAll('.topnav nav a').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      goToPage(Number(a.dataset.page));
    });
  });

  // pager buttons
  document.getElementById('next').addEventListener('click', nextPage);
  document.getElementById('prev').addEventListener('click', prevPage);

  // keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') nextPage();
    if (e.key === 'ArrowLeft') prevPage();
    if (e.key === 'Home') goToPage(0);
    if (e.key === 'End') goToPage(totalPages - 1);
  });

  // ensure starting view
  updateView();
});

// Helper: expose methods for console or later use
window.goToPage = goToPage;
window.nextPage = nextPage;
window.prevPage = prevPage;
