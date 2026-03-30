import { addToCart } from "./cart.js";
import { discountPercent, formatPrice, toBackground } from "./data.js";
import { t } from "./i18n.js";

const notify = (message) => {
  let toast = document.querySelector("[data-toast]");
  if (!toast) {
    toast = document.createElement("div");
    toast.setAttribute("data-toast", "true");
    toast.style.position = "fixed";
    toast.style.bottom = "18px";
    toast.style.right = "18px";
    toast.style.padding = "0.7rem 0.9rem";
    toast.style.background = "#1b2f39";
    toast.style.color = "#fff";
    toast.style.borderRadius = "12px";
    toast.style.zIndex = "120";
    toast.style.boxShadow = "0 8px 24px rgba(0,0,0,0.18)";
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.style.opacity = "1";
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => {
    toast.style.opacity = "0";
  }, 1400);
};

export const cardTemplate = (product) => `
  <article class="card">
    <div class="thumb-stack">
      <div class="thumb thumb-primary" style="background:${toBackground(product.imageFront)};"></div>
      <div class="thumb thumb-secondary" style="background:${toBackground(product.imageBack)};"></div>
      ${discountPercent(product) ? `<span class="badge-sale">-${discountPercent(product)}%</span>` : ""}
    </div>
    <div class="card-body">
      <p class="small">${t("common.categoryMeta", {
        category: t(`category.${product.category === "travel-bags" ? "travelBags" : product.category}`),
        segment: t(`segment.${product.segment}`),
        size: t(`size.${product.size === "one-size" ? "oneSize" : product.size}`)
      })}</p>
      <h3>${product.name}</h3>
      <p>${product.short}</p>
      <div class="price-row">
        <span class="price">
          ${formatPrice(product.price)}
          ${product.originalPrice ? `<span class="old-price">${formatPrice(product.originalPrice)}</span>` : ""}
        </span>
        <div>
          <a class="btn btn-ghost" href="product.html?id=${product.id}">${t("common.view")}</a>
          <button class="btn btn-primary" data-add="${product.id}">${t("common.add")}</button>
        </div>
      </div>
    </div>
  </article>
`;

export const bindAddToCart = (root = document) => {
  root.querySelectorAll("[data-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      addToCart(btn.getAttribute("data-add"), 1);
      notify(t("common.addedToCart"));
    });
  });
};
