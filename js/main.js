// Mobile menu and the repair request form.
(() => {
  "use strict";

  const burger = document.querySelector(".burger");
  const nav = document.getElementById("nav");
  const setMenu = (open) => {
    burger.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  };
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      setMenu(false);
      burger.focus();
    }
  });

  const form = document.querySelector("[data-request]");
  if (!form) return;

  const wanted = new URLSearchParams(location.search).get("service");
  const match = [...form.elements.service.options].find((o) => o.dataset.slug && o.dataset.slug === wanted);
  if (match) match.selected = true;

  // The site has no backend, so the request is handed to the visitor's own WhatsApp or mail app.
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const get = (k) => String(data.get(k) || "").trim();
    const text = [
      "Repair request for BNB Micro Tech",
      `Name: ${get("name")}`,
      `Shop: ${get("shop")}`,
      `Phone: ${get("phone")}`,
      `Device: ${get("device")}`,
      `Service: ${get("service") || "Not sure yet"}`,
      get("fault") && `Fault: ${get("fault")}`,
    ].filter(Boolean).join("\n");

    const email = e.submitter && e.submitter.value === "email";
    if (email) {
      location.href = `mailto:bnbmicrotechindia@gmail.com?subject=${encodeURIComponent(`Repair request: ${get("device")}`)}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`https://wa.me/919755526456?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }
    form.querySelector("[data-status]").textContent =
      `Your message is ready in ${email ? "your email app" : "WhatsApp"}. Press send there to reach us. If nothing opened, call +91 9755526456.`;
  });
})();
