import { getCartDetailed, removeFromCart, updateQty } from "./cart.js";
import { formatPrice } from "./data.js";
import { t } from "./i18n.js";

const mount = document.querySelector("[data-cart-lines]");
const subtotalEl = document.querySelector("[data-cart-subtotal]");
const shippingEl = document.querySelector("[data-cart-shipping]");
const totalEl = document.querySelector("[data-cart-total]");
const checkoutBtn = document.querySelector("[data-go-checkout]");

const render = () => {
  if (!mount || !subtotalEl || !shippingEl || !totalEl) return;

  const { lines, subtotal } = getCartDetailed();
  const shipping = subtotal >= 180 || subtotal === 0 ? 0 : 12;
  const total = subtotal + shipping;

  mount.innerHTML = lines.length
    ? lines
        .map(
          (line) => `
      <div class="cart-item">
        <div>
          <h3>${line.product.name}</h3>
          <p class="small">${line.product.short}</p>
          <p class="small">
            ${formatPrice(line.product.price)} ${t("cart.each")}
            ${line.product.originalPrice ? `<span class="old-price">${formatPrice(line.product.originalPrice)}</span>` : ""}
          </p>
          <label class="label" for="qty-${line.product.id}">${t("cart.qty")}</label>
          <input id="qty-${line.product.id}" type="number" min="1" max="99" value="${line.qty}" data-qty="${line.product.id}" style="max-width:90px;" />
        </div>
        <div style="text-align:right; display:flex; flex-direction:column; gap:0.5rem; align-items:end;">
          <strong>${formatPrice(line.lineTotal)}</strong>
          <button class="btn btn-ghost" data-remove="${line.product.id}">${t("cart.remove")}</button>
        </div>
      </div>
    `
        )
        .join("")
    : `<div class="panel"><h3>${t("cart.emptyTitle")}</h3><p>${t("cart.emptyText")}</p><a href="shop.html" class="btn btn-primary">${t("cart.browse")}</a></div>`;

  subtotalEl.textContent = formatPrice(subtotal);
  shippingEl.textContent = shipping === 0 ? t("cart.free") : formatPrice(shipping);
  totalEl.textContent = formatPrice(total);

  if (checkoutBtn) {
    checkoutBtn.style.pointerEvents = lines.length ? "auto" : "none";
    checkoutBtn.style.opacity = lines.length ? "1" : "0.5";
  }

  mount.querySelectorAll("[data-remove]").forEach((btn) => {
    btn.addEventListener("click", () => {
      removeFromCart(btn.getAttribute("data-remove"));
      render();
    });
  });

  mount.querySelectorAll("[data-qty]").forEach((input) => {
    input.addEventListener("change", () => {
      updateQty(input.getAttribute("data-qty"), Number(input.value));
      render();
    });
  });
};

render();
window.addEventListener("cart:updated", render);
