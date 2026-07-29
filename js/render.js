/* ============================================================
   Renders BOOKS (from books-data.js) into the DOM.
   Nothing here needs editing when a book is added — only
   books-data.js does.
   ============================================================ */

function starIcon(filled){
  const cls = filled ? "star-fill" : "star-empty";
  return `<svg class="${cls}" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 1.2l2.55 5.53 6.05.63-4.55 4.13 1.27 5.96L10 14.9l-5.32 2.55 1.27-5.96L1.4 7.36l6.05-.63L10 1.2z"/>
  </svg>`;
}

function renderStars(rating){
  let out = "";
  for (let i = 1; i <= 5; i++){ out += starIcon(i <= rating); }
  return `<div class="book-rating">${out}</div>`;
}

function amazonIcon(){
  return `<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M10 1l1.6 3.6L15 5l-2.7 2.5.7 3.6L10 9.3 6.9 11l.7-3.5L5 5l3.4-.4L10 1z"/></svg>`;
}

/* ---- Shared cover image markup ---- */
function coverImage(book){
  return `<img
    src="${book.coverImage}"
    alt="${book.title} cover"
    class="book-cover-image"
    loading="lazy"
  />`;
}

/* ---- Favorites row (homepage) ---- */
function renderFavorites(){
  const mount = document.getElementById("favorites-grid");
  if (!mount) return;
  const favs = window.BOOKS.filter(b => b.favorite);
  mount.innerHTML = favs.map(book => `
    <a class="fav-card" href="${book.category}.html#${book.id}">
      <div class="fav-cover">${coverImage(book)}</div>
      <span class="fav-category">${window.CATEGORY_META[book.category].label}</span>
      <h3 class="fav-title">${book.title}</h3>
      <p class="fav-author">${book.author}</p>
      <p class="fav-shift">${book.mindsetShift}</p>
    </a>
  `).join("");
}

/* ---- Category page: full vertical list of wide book rows ---- */
function renderCategoryPage(categorySlug){
  const mount = document.getElementById("book-list");
  if (!mount) return;
  const meta = window.CATEGORY_META[categorySlug];
  const titleEl = document.getElementById("page-title");
  const introEl = document.getElementById("page-intro");
  if (titleEl && meta) titleEl.textContent = meta.label;
  if (introEl && meta) introEl.textContent = meta.intro;

  const books = window.BOOKS.filter(b => b.category === categorySlug);

  mount.innerHTML = books.map(book => `
    <article class="book-row" id="${book.id}">
      <div class="book-cover">${coverImage(book)}</div>
      <div class="book-info">
        <span class="eyebrow">${meta ? meta.label : ""}</span>
        <h2 class="book-title">${book.title}</h2>
        <p class="book-author">${book.author}</p>
        ${renderStars(book.rating)}
        <div class="book-block">
          <span class="label">Biggest Mindset Shift</span>
          <p>${book.mindsetShift}</p>
        </div>
        <div class="book-block">
          <span class="label">Who Should Read It</span>
          <p>${book.whoShouldRead}</p>
        </div>
        <a class="amazon-btn" href="${book.amazonUrl}" target="_blank" rel="noopener sponsored">
          ${amazonIcon()} Find it on Amazon
        </a>
      </div>
    </article>
  `).join("");
}

/* ---- Mobile nav toggle ---- */
function initNavToggle(){
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initNavToggle();
  renderFavorites();
  const categorySlug = document.body.dataset.category;
  if (categorySlug) renderCategoryPage(categorySlug);
});
