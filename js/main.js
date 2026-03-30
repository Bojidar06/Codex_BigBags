import { getCartCount, getCartDetailed } from "./cart.js";
import { formatPrice, storeInfo, toBackground } from "./data.js";
import { applyTranslations, getLanguage, initLanguage, setLanguage, t } from "./i18n.js";

const insertAnnouncement = () => {
  if (document.querySelector(".promo-strip")) return;
  const header = document.querySelector(".topbar");
  if (!header) return;

  const now = new Date();
  const monthNameEn = now.toLocaleString("en-US", { month: "long" });
  const monthName = t(`month.${monthNameEn}`) === `month.${monthNameEn}` ? monthNameEn : t(`month.${monthNameEn}`);

  const strip = document.createElement("div");
  strip.className = "promo-strip";
  strip.innerHTML = `
    <div class="wrapper promo-inner">
      <p>${t("promo.sale", { month: monthName })}</p>
      <div class="promo-socials">
        <a href="${storeInfo.instagram}" target="_blank" rel="noreferrer">Instagram</a>
        <a href="${storeInfo.facebook}" target="_blank" rel="noreferrer">Facebook</a>
        <a href="${storeInfo.tiktok}" target="_blank" rel="noreferrer">TikTok</a>
        <a href="contact.html">${storeInfo.phone}</a>
      </div>
    </div>
  `;
  header.before(strip);
};

const buildHeaderMenus = () => {
  const wrapper = document.querySelector(".topbar .wrapper");
  if (!wrapper) return;

  wrapper.innerHTML = `
    <a class="logo" href="index.html">Big <span>Bags</span></a>
    <nav class="nav-links">
      <a data-nav href="index.html">${t("nav.home")}</a>
      <a data-nav href="shop.html">${t("nav.shop")}</a>
      <div class="nav-dropdown">
        <a href="shop.html?category=suitcases">${t("nav.suitcases")}</a>
        <div class="dropdown-menu">
          <a href="shop.html?category=suitcases">${t("dropdown.allSuitcases")}</a>
          <a href="shop.html?category=suitcases&size=20">${t("dropdown.cabin20")}</a>
          <a href="shop.html?category=suitcases&size=24">${t("dropdown.medium24")}</a>
          <a href="shop.html?category=suitcases&size=28">${t("dropdown.large28")}</a>
          <a href="shop.html?category=suitcases&segment=business">${t("dropdown.businessSuitcases")}</a>
        </div>
      </div>
      <div class="nav-dropdown">
        <a href="shop.html?category=backpacks">${t("nav.backpacks")}</a>
        <div class="dropdown-menu">
          <a href="shop.html?category=backpacks">${t("dropdown.allBackpacks")}</a>
          <a href="shop.html?category=backpacks&segment=men">${t("dropdown.mensBackpacks")}</a>
          <a href="shop.html?category=backpacks&segment=children">${t("dropdown.kidsBackpacks")}</a>
          <a href="shop.html?category=backpacks&size=s">${t("dropdown.smallBackpacks")}</a>
          <a href="shop.html?category=backpacks&size=m">${t("dropdown.mediumBackpacks")}</a>
          <a href="shop.html?category=backpacks&size=l">${t("dropdown.largeBackpacks")}</a>
        </div>
      </div>
      <div class="nav-dropdown">
        <a href="shop.html?category=wallets">${t("nav.accessories")}</a>
        <div class="dropdown-menu">
          <a href="shop.html?category=wallets">${t("dropdown.wallets")}</a>
          <a href="shop.html?category=covers">${t("dropdown.covers")}</a>
          <a href="shop.html?category=travel-bags">${t("dropdown.travelBags")}</a>
          <a href="shop.html?discount=1">${t("dropdown.onSale")}</a>
        </div>
      </div>
      <a data-nav href="about.html">${t("nav.about")}</a>
      <a data-nav href="contact.html">${t("nav.contact")}</a>
      <a data-nav href="location.html">${t("nav.location")}</a>
      <label class="lang-switch">
        <span>${t("common.language")}:</span>
        <select data-language-switch>
          <option value="bg" ${getLanguage() === "bg" ? "selected" : ""}>${t("lang.bg")}</option>
          <option value="en" ${getLanguage() === "en" ? "selected" : ""}>${t("lang.en")}</option>
          <option value="ru" ${getLanguage() === "ru" ? "selected" : ""}>${t("lang.ru")}</option>
        </select>
      </label>
      <div class="cart-entry">
        <a data-nav href="cart.html">${t("nav.cart")} <span data-cart-count class="cart-badge">0</span></a>
        <div class="mini-cart" data-mini-cart>
          <div data-mini-cart-lines></div>
          <div class="mini-cart-footer">
            <p class="price-row"><span>${t("cart.subtotal")}</span><strong data-mini-cart-subtotal>0.00 BGN</strong></p>
            <div class="cta-row">
              <a class="btn btn-ghost" href="cart.html">${t("nav.openCart")}</a>
              <a class="btn btn-primary" href="checkout.html">${t("nav.checkout")}</a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  `;
};

const setActiveNav = () => {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav]").forEach((link) => {
    const target = (link.getAttribute("href") || "").split("?")[0];
    link.classList.toggle("active", target === path);
  });
};

const bindCartUi = () => {
  const badge = document.querySelector("[data-cart-count]");
  const linesEl = document.querySelector("[data-mini-cart-lines]");
  const subtotalEl = document.querySelector("[data-mini-cart-subtotal]");

  const render = () => {
    const { lines, subtotal } = getCartDetailed();
    if (badge) badge.textContent = String(getCartCount());

    if (linesEl) {
      linesEl.innerHTML = lines.length
        ? lines
            .slice(0, 4)
            .map(
              (line) => `
              <div class="mini-line">
                <div class="mini-thumb" style="background:${toBackground(line.product.imageFront)}"></div>
                <div>
                  <p>${line.product.name}</p>
                  <p class="small">${t("common.lineQty", { qty: line.qty, price: formatPrice(line.product.price) })}</p>
                </div>
              </div>
            `
            )
            .join("")
        : `<p class='small'>${t("common.yourCartEmpty")}</p>`;
    }

    if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  };

  render();
  window.addEventListener("cart:updated", render);
};

const setupReveal = () => {
  const revealEls = document.querySelectorAll(".reveal");
  if (!revealEls.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );

  revealEls.forEach((el) => observer.observe(el));
};

const setupParallax = () => {
  const stage = document.querySelector("[data-parallax]");
  if (!stage) return;

  const layers = stage.querySelectorAll("[data-speed]");
  if (!layers.length) return;

  const update = () => {
    const rect = stage.getBoundingClientRect();
    const offset = (window.innerHeight - rect.top) * 0.13;

    layers.forEach((layer) => {
      const speed = Number(layer.getAttribute("data-speed")) || 0;
      layer.style.transform = `translate3d(0, ${offset * speed}px, 0)`;
    });
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
};

const bindLanguageSwitcher = () => {
  const select = document.querySelector("[data-language-switch]");
  if (!select) return;
  select.addEventListener("change", () => {
    setLanguage(select.value);
    window.location.reload();
  });
};

initLanguage();
insertAnnouncement();
buildHeaderMenus();
applyTranslations(document);
setActiveNav();
bindCartUi();
bindLanguageSwitcher();
setupReveal();
setupParallax();
