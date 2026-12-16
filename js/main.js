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

  // Scroll-scrubbed hardware teardown canvas (frame sequence from video.mp4)
  const scrub = document.querySelector("[data-hero-scrub]");
  if (scrub) {
    const canvas = scrub.querySelector("[data-hero-canvas]");
    const bar = scrub.querySelector("[data-hero-progress]");
    const stages = Array.from(scrub.querySelectorAll("[data-hero-stage]"));
    const base = scrub.dataset.framesBase || "assets/frames/frame_";
    const total = Number(scrub.dataset.frameCount || 96);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas && canvas.getContext("2d");

    if (canvas && ctx && total > 0) {
      const frames = new Array(total);
      let currentIdx = 0;
      let rafPending = false;

      const pad = (n) => String(n).padStart(3, "0");
      const drawImageCover = (img) => {
        if (!img || !img.complete || !img.naturalWidth) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const cw = canvas.clientWidth || window.innerWidth;
        const ch = canvas.clientHeight || window.innerHeight;
        const tw = Math.round(cw * dpr);
        const th = Math.round(ch * dpr);
        if (canvas.width !== tw || canvas.height !== th) {
          canvas.width = tw;
          canvas.height = th;
        }
        const ir = img.naturalWidth / img.naturalHeight;
        const cr = tw / th;
        let dw, dh, dx, dy;
        if (cr > ir) {
          dw = tw;
          dh = tw / ir;
          dx = 0;
          dy = (th - dh) * 0.5;
        } else {
          dh = th;
          dw = th * ir;
          dx = (tw - dw) * 0.5;
          dy = 0;
        }
        ctx.clearRect(0, 0, tw, th);
        ctx.drawImage(img, dx, dy, dw, dh);
      };

      const findNearestLoaded = (idx) => {
        if (frames[idx] && frames[idx].complete && frames[idx].naturalWidth) return frames[idx];
        for (let d = 1; d < total; d++) {
          if (idx - d >= 0 && frames[idx - d]?.complete && frames[idx - d].naturalWidth) return frames[idx - d];
          if (idx + d < total && frames[idx + d]?.complete && frames[idx + d].naturalWidth) return frames[idx + d];
        }
        return null;
      };

      const loadFrame = (idx) =>
        new Promise((resolve) => {
          if (frames[idx]) return resolve();
          const img = new Image();
          img.decoding = "async";
          img.onload = () => {
            if (idx === currentIdx || idx === 0) drawImageCover(findNearestLoaded(currentIdx));
            resolve();
          };
          img.onerror = resolve;
          img.src = `${base}${pad(idx + 1)}.webp`;
          frames[idx] = img;
        });

      const updateScrub = () => {
        rafPending = false;
        const rect = scrub.getBoundingClientRect();
        const stickyH = scrub.querySelector(".hero-scrub__sticky")?.offsetHeight || window.innerHeight;
        const maxScroll = Math.max(1, scrub.offsetHeight - stickyH);
        const p = reduced ? 0 : Math.min(1, Math.max(0, -rect.top / maxScroll));

        const nextIdx = Math.min(total - 1, Math.max(0, Math.round(p * (total - 1))));
        currentIdx = nextIdx;
        const img = findNearestLoaded(nextIdx);
        if (img) drawImageCover(img);

        if (bar) bar.style.transform = `scaleX(${p.toFixed(4)})`;

        // Disjoint stage windows so labels never overlap mid-scroll
        const activeStage = p < 0.23 ? 0 : p < 0.52 ? 1 : p < 0.80 ? 2 : 3;
        stages.forEach((st, i) => {
          const active = i === activeStage;
          st.classList.toggle("is-active", active);
          st.setAttribute("aria-hidden", String(!active));
        });
      };

      const requestUpdate = () => {
        if (!rafPending) {
          rafPending = true;
          requestAnimationFrame(updateScrub);
        }
      };

      // Priority load: frame 0 + keyframes first, then remaining frames in small batches
      (async () => {
        await loadFrame(0);
        updateScrub();
        if (reduced) return;
        const keyIndices = [];
        for (let i = 4; i < total; i += 4) keyIndices.push(i);
        await Promise.all(keyIndices.map(loadFrame));
        const rest = [];
        for (let i = 1; i < total; i++) if (!frames[i]) rest.push(i);
        for (let i = 0; i < rest.length; i += 6) {
          await Promise.all(rest.slice(i, i + 6).map(loadFrame));
        }
      })();

      window.addEventListener("scroll", requestUpdate, { passive: true });
      window.addEventListener("resize", requestUpdate, { passive: true });
    }
  }

  const form = document.querySelector("[data-request]");
  if (!form) return;

  const wanted = new URLSearchParams(location.search).get("service");
  const match = [...form.elements.service.options].find((o) => o.dataset.slug && o.dataset.slug === wanted);
  if (match) match.selected = true;

  // Log every repair lead to /api/lead (Google Sheets) and open the visitor's WhatsApp or mail app.
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const get = (k) => String(data.get(k) || "").trim();
    const email = e.submitter && e.submitter.value === "email";
    const channel = email ? "email" : "whatsapp";
    const lead = {
      name: get("name"),
      shop: get("shop"),
      phone: get("phone"),
      device: get("device"),
      service: get("service") || "Not sure yet",
      fault: get("fault"),
      channel,
      sourceUrl: location.href,
    };

    const text = [
      "Repair request for BNB Micro Tech",
      `Name: ${lead.name}`,
      `Shop: ${lead.shop}`,
      `Phone: ${lead.phone}`,
      `Device: ${lead.device}`,
      `Service: ${lead.service}`,
      lead.fault && `Fault: ${lead.fault}`,
    ].filter(Boolean).join("\n");

    const statusEl = form.querySelector("[data-status]");
    statusEl.textContent = "Saving your request...";

    const leadPromise = fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      keepalive: true,
    }).then((r) => r.ok).catch(() => false);

    if (email) {
      location.href = `mailto:bnbmicrotechindia@gmail.com?subject=${encodeURIComponent(`Repair request: ${lead.device}`)}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`https://wa.me/919755526456?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }

    const saved = await leadPromise;
    statusEl.textContent = saved
      ? `Lead logged and your message is ready in ${email ? "your email app" : "WhatsApp"}. Press send there to reach us, or call +91 9755526456.`
      : `Your message is ready in ${email ? "your email app" : "WhatsApp"}. Press send there to reach us. If nothing opened, call +91 9755526456.`;
  });
})();
