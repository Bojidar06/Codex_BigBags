import { t } from "./i18n.js";

const form = document.querySelector("[data-contact-form]");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    alert(t("contact.sent"));
    form.reset();
  });
}
