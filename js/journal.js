/* ==========================================================================
   NOIR & BEAN — Journal Listing, Category Filter & Article Reader
   ========================================================================== */

(function () {
  "use strict";

  if (!window.NB_DATA) return;
  const articles = window.NB_DATA.articles;

  // 1. Journal Index Page (journal.html)
  const featuredRoot = document.getElementById("journal-featured-root");
  const gridRoot = document.getElementById("journal-grid-root");
  const filterTabs = document.querySelectorAll("[data-journal-filter]");

  if (featuredRoot && gridRoot) {
    const featured = articles.find((a) => a.featured) || articles[0];
    const others = articles.filter((a) => a.slug !== featured.slug);

    featuredRoot.innerHTML = `
      <article class="journal-featured">
        <a href="article.html?slug=${featured.slug}" class="photo-frame aspect-4-3">
          <img src="${featured.image}" alt="${featured.imageAlt}">
        </a>
        <div class="journal-featured-body">
          <div class="journal-meta">
            <span class="cat">${featured.category}</span>
            <span>${featured.date}</span>
            <span>${featured.readTime}</span>
          </div>
          <h2 class="display-lg">
            <a href="article.html?slug=${featured.slug}">${featured.title}</a>
          </h2>
          <p class="body-copy">${featured.excerpt}</p>
          <span class="meta-label">By ${featured.author}</span>
          <div style="margin-top: 0.4rem;">
            <a href="article.html?slug=${featured.slug}" class="text-link">
              Read article <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </article>
    `;

    const renderGrid = (category) => {
      const list = category === "All" ? others : articles.filter((a) => a.category === category);
      featuredRoot.style.display = category === "All" ? "block" : "none";

      gridRoot.innerHTML = list
        .map(
          (art) => `
          <article class="journal-entry">
            <a href="article.html?slug=${art.slug}" class="photo-frame aspect-4-3">
              <img src="${art.image}" alt="${art.imageAlt}" loading="lazy">
            </a>
            <div class="journal-meta">
              <span class="cat">${art.category}</span>
              <span>${art.date}</span>
              <span>${art.readTime}</span>
            </div>
            <h3>
              <a href="article.html?slug=${art.slug}">${art.title}</a>
            </h3>
            <p>${art.excerpt}</p>
            <div style="margin-top: 0.25rem;">
              <a href="article.html?slug=${art.slug}" class="text-link">
                Read article <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        `
        )
        .join("");
    };

    renderGrid("All");

    filterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const cat = tab.dataset.journalFilter;
        filterTabs.forEach((t) => {
          const match = t === tab;
          t.classList.toggle("active", match);
          t.setAttribute("aria-selected", match ? "true" : "false");
        });
        renderGrid(cat);
      });
    });
  }

  // 2. Reusable Article Detail Page (article.html?slug=...)
  const articleRoot = document.getElementById("article-root");
  if (articleRoot) {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    const index = Math.max(
      0,
      articles.findIndex((a) => a.slug === slug)
    );
    const article = articles[index];
    const prevArticle = articles[(index - 1 + articles.length) % articles.length];
    const nextArticle = articles[(index + 1) % articles.length];

    document.title = `${article.title} — NOIR & BEAN Journal`;

    articleRoot.innerHTML = `
      <section class="article-hero">
        <div class="container-narrow" style="display:grid; gap:1.35rem;">
          <a href="journal.html" class="text-link" style="justify-self:start;">
            <span aria-hidden="true">←</span> Back to Journal
          </a>
          <div class="journal-meta" style="margin-top:0.5rem;">
            <span class="cat">${article.category}</span>
            <span>${article.date}</span>
            <span>${article.readTime}</span>
          </div>
          <h1 class="display-lg">${article.title}</h1>
          <p class="lead">${article.excerpt}</p>
          <p class="meta-label">Written by ${article.author}</p>
        </div>
      </section>

      <div class="container" style="margin-top: clamp(2rem, 4vw, 3.25rem);">
        <div class="photo-frame aspect-16-9">
          <img src="${article.image}" alt="${article.imageAlt}">
        </div>
      </div>

      <article class="container-narrow article-body">
        <p class="lead-para">${article.leadParagraph}</p>

        ${article.sections
          .map(
            (s) => `
          <h2>${s.heading}</h2>
          <p>${s.text}</p>
        `
          )
          .join("")}

        <blockquote class="article-pullquote">“${article.pullQuote}”</blockquote>

        <h2>${article.closingHeading}</h2>
        <p>${article.closingText}</p>

        <aside class="article-takeaways" aria-label="Key takeaways">
          <span class="eyebrow eyebrow-plain">From the Roastery Notes</span>
          <ul>
            ${article.takeaways.map((t) => `<li>${t}</li>`).join("")}
          </ul>
        </aside>

        <nav class="article-nav" aria-label="Adjacent journal articles">
          <a href="article.html?slug=${prevArticle.slug}" style="display:grid; gap:0.25rem; max-width: 300px;">
            <span class="meta-label">← Previous</span>
            <span class="display-sm">${prevArticle.title}</span>
          </a>
          <a href="article.html?slug=${nextArticle.slug}" style="display:grid; gap:0.25rem; max-width: 300px; text-align: right; margin-left: auto;">
            <span class="meta-label">Next →</span>
            <span class="display-sm">${nextArticle.title}</span>
          </a>
        </nav>
      </article>
    `;
  }
})();
