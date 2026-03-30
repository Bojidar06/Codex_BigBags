import { categories, products, segments, sizes } from "./data.js";
import { t } from "./i18n.js";
import { bindAddToCart, cardTemplate } from "./ui.js";

const categoryEl = document.querySelector("[data-filter-category]");
const segmentEl = document.querySelector("[data-filter-segment]");
const sizeEl = document.querySelector("[data-filter-size]");
const searchEl = document.querySelector("[data-filter-search]");
const mount = document.querySelector("[data-shop-grid]");
const params = new URLSearchParams(window.location.search);
const discountOnly = params.get("discount") === "1";

if (categoryEl && segmentEl && sizeEl && mount) {
  categoryEl.innerHTML = categories
    .map((cat) => `<option value="${cat.id}">${t(cat.labelKey)}</option>`)
    .join("");
  segmentEl.innerHTML = segments
    .map((segment) => `<option value="${segment.id}">${t(segment.labelKey)}</option>`)
    .join("");
  sizeEl.innerHTML = sizes
    .map((size) => `<option value="${size.id}">${t(size.labelKey)}</option>`)
    .join("");

  const safeSet = (el, value) => {
    if (!value) return;
    if ([...el.options].some((option) => option.value === value)) {
      el.value = value;
    }
  };

  safeSet(categoryEl, params.get("category"));
  safeSet(segmentEl, params.get("segment"));
  safeSet(sizeEl, params.get("size"));
  if (searchEl && params.get("q")) searchEl.value = params.get("q");

  const render = () => {
    const category = categoryEl.value;
    const segment = segmentEl.value;
    const size = sizeEl.value;
    const query = (searchEl?.value || "").toLowerCase().trim();

    const filtered = products.filter((item) => {
      const categoryMatch = category === "all" || item.category === category;
      const segmentMatch = segment === "all" || item.segment === segment;
      const sizeMatch = size === "all" || item.size === size;
      const textMatch =
        item.name.toLowerCase().includes(query) ||
        item.short.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      const discountMatch = !discountOnly || Boolean(item.originalPrice);
      return categoryMatch && segmentMatch && sizeMatch && textMatch && discountMatch;
    });

    mount.innerHTML = filtered.length
      ? filtered.map(cardTemplate).join("")
      : `<div class="panel"><h3>${t("shop.noProductsTitle")}</h3><p>${t("shop.noProductsText")}</p></div>`;

    bindAddToCart(mount);
  };

  categoryEl.addEventListener("change", render);
  segmentEl.addEventListener("change", render);
  sizeEl.addEventListener("change", render);
  searchEl?.addEventListener("input", render);
  render();
}
