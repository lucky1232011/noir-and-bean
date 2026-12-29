/* ==========================================================================
   NOIR & BEAN — Menu Page Rendering & Live Category Filtering
   ========================================================================== */

(function () {
  "use strict";

  const root = document.getElementById("menu-root");
  const filterTabs = document.querySelectorAll("[data-filter]");
  if (!root || !window.NB_DATA) return;

  const categories = window.NB_DATA.menuCategories;

  const formatINR = (num) => `₹${Number(num).toLocaleString("en-IN")}`;

  const renderCategories = () => {
    root.innerHTML = categories
      .map((cat) => {
        const itemsHTML = cat.items
          .map(
            (item) => `
          <article class="menu-row">
            <h3 class="menu-item-name">
              <span>${item.name}</span>
              ${
                item.tag
                  ? `<span class="menu-tag ${item.tagTone === "terracotta" ? "tag-terracotta" : ""}">${item.tag}</span>`
                  : ""
              }
            </h3>
            <span class="menu-item-price" aria-label="${item.price} Indian Rupees">${formatINR(item.price)}</span>
            <p class="menu-item-desc">${item.desc}</p>
            <p class="menu-item-meta">${item.meta}</p>
          </article>
        `
          )
          .join("");

        return `
          <section class="menu-category-block" id="${cat.id}" data-category="${cat.id}" aria-labelledby="heading-${cat.id}">
            <div class="container">
              <div class="menu-category-layout">
                <aside class="menu-category-aside">
                  <span class="oversized-num" aria-hidden="true">${cat.num}</span>
                  <h2 class="display-md" id="heading-${cat.id}">${cat.title}</h2>
                  <p class="menu-category-note">${cat.subtitle}</p>
                  <div class="photo-frame aspect-4-3" style="margin-top: 0.5rem;">
                    <img src="${cat.image}" alt="${cat.imageAlt}" loading="lazy">
                  </div>
                </aside>
                <div class="menu-list" role="list">
                  ${itemsHTML}
                </div>
              </div>
            </div>
          </section>
        `;
      })
      .join("");
  };

  const applyFilter = (filterId, updateHash = false) => {
    const blocks = root.querySelectorAll(".menu-category-block");
    filterTabs.forEach((tab) => {
      const isMatch = tab.dataset.filter === filterId;
      tab.classList.toggle("active", isMatch);
      tab.setAttribute("aria-selected", isMatch ? "true" : "false");
    });

    blocks.forEach((block) => {
      const show = filterId === "all" || block.dataset.category === filterId;
      block.classList.toggle("is-hidden", !show);
    });

    if (updateHash) {
      if (filterId === "all") {
        history.replaceState(null, "", window.location.pathname);
      } else {
        history.replaceState(null, "", `#${filterId}`);
      }
    }
  };

  renderCategories();

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.filter;
      applyFilter(target, true);
      if (target !== "all") {
        const el = document.getElementById(target);
        if (el) {
          const offset = 138;
          const top = el.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: "smooth" });
        }
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  });

  // Respect URL hash on arrival (e.g. menu.html#cold-coffee from quiz)
  const initialHash = window.location.hash.replace("#", "").trim();
  const validIds = new Set(categories.map((c) => c.id));
  if (initialHash && validIds.has(initialHash)) {
    applyFilter("all", false);
    setTimeout(() => {
      const el = document.getElementById(initialHash);
      if (el) {
        const offset = 138;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }, 80);
  }
})();
