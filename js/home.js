import { products } from "./data.js";
import { bindAddToCart, cardTemplate } from "./ui.js";

const mount = document.querySelector("[data-featured-grid]");
if (mount) {
  mount.innerHTML = products.slice(0, 6).map(cardTemplate).join("");
  bindAddToCart(mount);
}
