import { formatPrice, storeInfo } from "./data.js";
import { t } from "./i18n.js";

const mount = document.querySelector("[data-order-success]");

if (mount) {
  const params = new URLSearchParams(window.location.search);
  const orderIdFromUrl = params.get("order") || "";

  let order = null;
  try {
    order = JSON.parse(localStorage.getItem("bigbags-last-order") || "null");
  } catch {
    order = null;
  }

  if (!order) {
    mount.innerHTML = `
      <div class="panel">
        <h1>${t("order.missingTitle")}</h1>
        <p>${t("order.missingText")}</p>
        <a class="btn btn-primary" href="shop.html">${t("order.continueShopping")}</a>
      </div>
    `;
  } else {
    mount.innerHTML = `
      <div class="panel">
        <h1>${t("order.thankYou", { store: storeInfo.name })}</h1>
        <p>${t("order.success", { id: orderIdFromUrl || order.orderId })}</p>
        <p>${t("order.email", { email: order.customer.email })}</p>
        <p>${t("order.total", { total: formatPrice(order.total) })}</p>
        <p class="small">${t("order.support", { address: storeInfo.address })}</p>
        <div class="cta-row">
          <a class="btn btn-primary" href="shop.html">${t("order.shopMore")}</a>
          <a class="btn btn-ghost" href="index.html">${t("order.home")}</a>
        </div>
      </div>
    `;
  }
}
