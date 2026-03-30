import { addToCart } from "./cart.js";
import { byId, discountPercent, formatPrice, products, toBackground } from "./data.js";
import { t } from "./i18n.js";
import { bindAddToCart, cardTemplate } from "./ui.js";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const product = byId(id);

const mount = document.querySelector("[data-product-main]");
const related = document.querySelector("[data-related]");

if (mount) {
  if (!product) {
    mount.innerHTML = `<div class="panel"><h2>${t("product.notFoundTitle")}</h2><p>${t("product.notFoundText")}</p><a class="btn btn-primary" href="shop.html">${t("product.goShop")}</a></div>`;
  } else {
    mount.innerHTML = `
      <div class="panel">
        <div class="thumb" data-pdp-main-image style="background:${toBackground(product.imageFront)}; border-radius:14px; aspect-ratio: 16 / 11;"></div>
        <div class="cta-row">
          <button class="btn btn-ghost" type="button" data-pdp-image="front">${t("product.frontView")}</button>
          <button class="btn btn-ghost" type="button" data-pdp-image="back">${t("product.backView")}</button>
        </div>
      </div>
      <div class="panel">
        <p class="small">${t("common.categoryMeta", {
          category: t(`category.${product.category === "travel-bags" ? "travelBags" : product.category}`),
          segment: t(`segment.${product.segment}`),
          size: t(`size.${product.size === "one-size" ? "oneSize" : product.size}`)
        })}</p>
        <h1>${product.name}</h1>
        <p>${product.description}</p>
        <p class="price">
          ${formatPrice(product.price)}
          ${product.originalPrice ? `<span class="old-price">${formatPrice(product.originalPrice)}</span>` : ""}
        </p>
        ${discountPercent(product) ? `<p class="small">${t("product.saleSave", { percent: discountPercent(product) })}</p>` : ""}
        <div class="cta-row">
          <button class="btn btn-primary" data-pdp-add>${t("product.addToCart")}</button>
          <a class="btn btn-ghost" href="shop.html">${t("product.keepShopping")}</a>
        </div>
      </div>
    `;

    mount.querySelector("[data-pdp-add]")?.addEventListener("click", () => {
      addToCart(product.id, 1);
    });
    mount.querySelectorAll("[data-pdp-image]").forEach((button) => {
      button.addEventListener("click", () => {
        const side = button.getAttribute("data-pdp-image");
        const imageEl = mount.querySelector("[data-pdp-main-image]");
        if (!imageEl) return;
        const image = side === "back" ? product.imageBack : product.imageFront;
        imageEl.style.background = toBackground(image);
      });
    });

    const relatedItems = products
      .filter((item) => item.category === product.category && item.id !== product.id)
      .slice(0, 3);

    if (related && relatedItems.length) {
      related.innerHTML = relatedItems.map(cardTemplate).join("");
      bindAddToCart(related);
    }
  }
}
