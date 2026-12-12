/* ==========================================================================
   BNB Micro Tech India Pvt. Ltd. — Interactive Runtime
   Handles navigation drawer, B2B API switcher, accordions, load more,
   partner repair intake form, and intersection-observer reveal transitions.
   ========================================================================== */

(function () {
  "use strict";

  const CODE_SNIPPETS = {
    javascript: {
      raw: `const trackRepairJob = async (jobId) => {\n  const res = await fetch(\`/api/jobs/\${jobId}\`);\n\n  if (!res.ok) {\n    throw new Error("Repair ticket not found");\n  }\n\n  const job = await res.json();\n  return {\n    device: job.deviceModel,\n    stage: job.benchStage,\n    turnaround: job.etaHours,\n  };\n};`,
      html: `<span style="color:#c792ea">const</span> <span style="color:#d6deeb">trackRepairJob</span> <span style="color:#89ddff">=</span> <span style="color:#c792ea">async</span> <span style="color:#89ddff">(</span><span style="color:#d6deeb">jobId</span><span style="color:#89ddff">) =&gt; {</span>
  <span style="color:#c792ea">const</span> <span style="color:#d6deeb">res</span> <span style="color:#89ddff">=</span> <span style="color:#c792ea">await</span> <span style="color:#82aaff">fetch</span><span style="color:#89ddff">(</span><span style="color:#c3e88d">\`/api/jobs/\${jobId}\`</span><span style="color:#89ddff">);</span>

  <span style="color:#c792ea">if</span> <span style="color:#89ddff">(!</span><span style="color:#d6deeb">res</span><span style="color:#89ddff">.</span><span style="color:#d6deeb">ok</span><span style="color:#89ddff">) {</span>
    <span style="color:#c792ea">throw</span> <span style="color:#c792ea">new</span> <span style="color:#ffcb6b">Error</span><span style="color:#89ddff">(</span><span style="color:#c3e88d">"Repair ticket not found"</span><span style="color:#89ddff">);</span>
  <span style="color:#89ddff">}</span>

  <span style="color:#c792ea">const</span> <span style="color:#d6deeb">job</span> <span style="color:#89ddff">=</span> <span style="color:#c792ea">await</span> <span style="color:#d6deeb">res</span><span style="color:#89ddff">.</span><span style="color:#82aaff">json</span><span style="color:#89ddff">();</span>
  <span style="color:#c792ea">return</span> <span style="color:#89ddff">{</span>
    <span style="color:#d6deeb">device</span><span style="color:#89ddff">:</span> <span style="color:#d6deeb">job</span><span style="color:#89ddff">.</span><span style="color:#d6deeb">deviceModel</span><span style="color:#89ddff">,</span>
    <span style="color:#d6deeb">stage</span><span style="color:#89ddff">:</span> <span style="color:#d6deeb">job</span><span style="color:#89ddff">.</span><span style="color:#d6deeb">benchStage</span><span style="color:#89ddff">,</span>
    <span style="color:#d6deeb">turnaround</span><span style="color:#89ddff">:</span> <span style="color:#d6deeb">job</span><span style="color:#89ddff">.</span><span style="color:#d6deeb">etaHours</span><span style="color:#89ddff">,</span>
  <span style="color:#89ddff">};</span>
<span style="color:#89ddff">};</span>`
    },
    python: {
      raw: `def submit_b2b_intake(partner_id: str, fault: str) -> dict:\n    payload = {\n        "partner_id": partner_id,\n        "fault_rail": fault,\n        "bench": "45X-STEREO",\n    }\n    res = requests.post("/api/b2b/jobs", json=payload)\n    if res.status_code != 200:\n        raise ValueError("Intake validation failed")\n\n    return res.json()`,
      html: `<span style="color:#c792ea">def</span> <span style="color:#82aaff">submit_b2b_intake</span><span style="color:#89ddff">(</span><span style="color:#d6deeb">partner_id</span><span style="color:#89ddff">:</span> <span style="color:#ffcb6b">str</span><span style="color:#89ddff">,</span> <span style="color:#d6deeb">fault</span><span style="color:#89ddff">:</span> <span style="color:#ffcb6b">str</span><span style="color:#89ddff">) -&gt;</span> <span style="color:#ffcb6b">dict</span><span style="color:#89ddff">:</span>
    <span style="color:#d6deeb">payload</span> <span style="color:#89ddff">= {</span>
        <span style="color:#c3e88d">"partner_id"</span><span style="color:#89ddff">:</span> <span style="color:#d6deeb">partner_id</span><span style="color:#89ddff">,</span>
        <span style="color:#c3e88d">"fault_rail"</span><span style="color:#89ddff">:</span> <span style="color:#d6deeb">fault</span><span style="color:#89ddff">,</span>
        <span style="color:#c3e88d">"bench"</span><span style="color:#89ddff">:</span> <span style="color:#c3e88d">"45X-STEREO"</span><span style="color:#89ddff">,</span>
    <span style="color:#89ddff">}</span>
    <span style="color:#d6deeb">res</span> <span style="color:#89ddff">=</span> <span style="color:#d6deeb">requests</span><span style="color:#89ddff">.</span><span style="color:#82aaff">post</span><span style="color:#89ddff">(</span><span style="color:#c3e88d">"/api/b2b/jobs"</span><span style="color:#89ddff">,</span> <span style="color:#d6deeb">json</span><span style="color:#89ddff">=</span><span style="color:#d6deeb">payload</span><span style="color:#89ddff">)</span>
    <span style="color:#c792ea">if</span> <span style="color:#d6deeb">res</span><span style="color:#89ddff">.</span><span style="color:#d6deeb">status_code</span> <span style="color:#89ddff">!=</span> <span style="color:#f78c6c">200</span><span style="color:#89ddff">:</span>
        <span style="color:#c792ea">raise</span> <span style="color:#ffcb6b">ValueError</span><span style="color:#89ddff">(</span><span style="color:#c3e88d">"Intake validation failed"</span><span style="color:#89ddff">)</span>

    <span style="color:#c792ea">return</span> <span style="color:#d6deeb">res</span><span style="color:#89ddff">.</span><span style="color:#82aaff">json</span><span style="color:#89ddff">()</span>`
    },
    curl: {
      raw: `curl -X GET \\\n  https://bnbmicrotech.vercel.app/api/jobs/BNB-45X-2084 \\\n  -H "Authorization: Bearer b2b_partner_live" \\\n  -H "X-Bench-Optics: 45X-STEREO"`,
      html: `<span style="color:#82aaff">curl</span> <span style="color:#d6deeb">-X</span> <span style="color:#ffcb6b">GET</span> <span style="color:#89ddff">\\</span>
  <span style="color:#d6deeb">https://bnbmicrotech.vercel.app/api/jobs/BNB-45X-2084</span> <span style="color:#89ddff">\\</span>
  <span style="color:#d6deeb">-H</span> <span style="color:#c3e88d">"Authorization: Bearer b2b_partner_live"</span> <span style="color:#89ddff">\\</span>
  <span style="color:#d6deeb">-H</span> <span style="color:#c3e88d">"X-Bench-Optics: 45X-STEREO"</span>`
    }
  };

  function initDrawer() {
    const toggle = document.querySelector("[data-menu-toggle]");
    const drawer = document.querySelector("[data-mobile-drawer]");
    const backdrop = document.querySelector("[data-drawer-backdrop]");
    if (!toggle || !drawer) return;

    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      drawer.classList.toggle("is-open", open);
      if (backdrop) backdrop.classList.toggle("is-open", open);
      document.body.style.overflow = open ? "hidden" : "";
    };

    toggle.addEventListener("click", () => {
      const next = toggle.getAttribute("aria-expanded") !== "true";
      setOpen(next);
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    if (backdrop) {
      backdrop.addEventListener("click", () => setOpen(false));
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1199) setOpen(false);
    });
  }

  function initCodeSwitcher() {
    const ide = document.querySelector("[data-code-ide]");
    if (!ide) return;

    const tabs = ide.querySelectorAll("[data-lang]");
    const pre = ide.querySelector("[data-code-content]");
    const lineCol = ide.querySelector("[data-code-lines]");
    const copyBtn = ide.querySelector("[data-copy-code]");
    let currentLang = "javascript";

    const render = (lang) => {
      const item = CODE_SNIPPETS[lang];
      if (!item || !pre || !lineCol) return;
      currentLang = lang;
      pre.innerHTML = item.html;
      const count = item.raw.split("\n").length;
      lineCol.innerHTML = Array.from({ length: count }, (_, i) => `<div>${i + 1}</div>`).join("");
      tabs.forEach((btn) => {
        btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
      });
    };

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => render(btn.getAttribute("data-lang")));
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const text = CODE_SNIPPETS[currentLang].raw;
        try {
          await navigator.clipboard.writeText(text);
          copyBtn.textContent = "Copied";
        } catch {
          copyBtn.textContent = "Copied";
        }
        setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 1600);
      });
    }

    render("javascript");
  }

  function initAccordions() {
    const items = document.querySelectorAll("[data-accordion-item]");
    items.forEach((item) => {
      const btn = item.querySelector("[data-accordion-trigger]");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const isOpen = item.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  function initLoadMore() {
    const btn = document.querySelector("[data-load-more]");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const hidden = document.querySelectorAll("[data-load-item].is-hidden-item");
      hidden.forEach((el) => el.classList.remove("is-hidden-item"));
      btn.textContent = "THAT’S EVERYTHING FOR NOW!";
      btn.disabled = true;
      btn.style.cursor = "default";
      btn.style.opacity = "0.7";
    });
  }

  function initContactForm() {
    const form = document.querySelector("[data-contact-form]");
    const status = document.querySelector("[data-form-status]");
    if (!form || !status) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const name = form.querySelector("[name='fullName']")?.value.trim() || "Partner";
      const email = form.querySelector("[name='email']")?.value.trim() || "";
      status.textContent = `B2B intake ticket logged for ${name} (${email}). BNB Micro Tech Component Lab responds within 2–4 hours — urgent desk: +91 9755526456.`;
      status.classList.add("is-visible");
      form.reset();
    });
  }

  function initScrollReveal() {
    const nodes = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!nodes.length) return;

    const revealVisibleOrPassed = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      for (const n of nodes) {
        if (n.classList.contains("is-revealed")) continue;
        const r = n.getBoundingClientRect();
        if (r.top <= vh + 60) {
          n.classList.add("is-revealed");
        }
      }
    };

    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
    );

    nodes.forEach((node) => observer.observe(node));
    window.addEventListener("scroll", revealVisibleOrPassed, { passive: true });
    revealVisibleOrPassed();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initDrawer();
    initCodeSwitcher();
    initAccordions();
    initLoadMore();
    initContactForm();
    initScrollReveal();
  });
})();
