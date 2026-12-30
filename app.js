(() => {
  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Kolkata local time
  const metaEl = document.getElementById("localMeta");
  function updateClock() {
    if (!metaEl) return;
    try {
      const fmt = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      });
      metaEl.textContent = `Kolkata, IN · ${fmt.format(new Date())} IST`;
    } catch (_) {}
  }
  updateClock();
  setInterval(updateClock, 30000);

  // Theme toggle (light default, neutral dark option)
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      if (themeMeta) themeMeta.setAttribute("content", next === "dark" ? "#0e0e0f" : "#fafafa");
      try { localStorage.setItem("sombee-theme-v3", next); } catch (_) {}
    });
  }

  // Project filters
  const items = Array.from(document.querySelectorAll(".proj-item"));
  document.querySelectorAll(".filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      document.querySelectorAll(".filter").forEach((b) => b.classList.toggle("active", b === btn));
      items.forEach((item) => {
        const match = filter === "all" || item.getAttribute("data-category") === filter;
        item.classList.toggle("hidden", !match);
        if (!match && item.classList.contains("open")) {
          item.classList.remove("open");
          const trig = item.querySelector(".proj-trigger");
          const sign = item.querySelector(".proj-toggle");
          if (trig) trig.setAttribute("aria-expanded", "false");
          if (sign) sign.textContent = "+";
        }
      });
    });
  });

  // Inline expandable project rows
  items.forEach((item) => {
    const trigger = item.querySelector(".proj-trigger");
    const sign = item.querySelector(".proj-toggle");
    if (!trigger) return;
    trigger.addEventListener("click", () => {
      const willOpen = !item.classList.contains("open");
      item.classList.toggle("open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
      if (sign) sign.textContent = willOpen ? "−" : "+";
    });
  });

  // Copy email inline feedback
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    const original = btn.textContent.trim();
    let timer = null;
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-email");
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        btn.textContent = "Copied";
        btn.classList.add("copied");
      } catch (_) {
        btn.textContent = email;
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove("copied");
      }, 1800);
    });
  });

  // Active sidebar section highlight
  const navLinks = Array.from(document.querySelectorAll(".side-nav a[data-nav]"));
  const sections = navLinks
    .map((a) => document.getElementById(a.getAttribute("data-nav")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (!visible.length) return;
        const id = visible[0].target.id;
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("data-nav") === id));
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
  }

  // Live GitHub repo count (fallback 19)
  fetch("https://api.github.com/users/som-bee")
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      const el = document.getElementById("repoCount");
      if (el && data && typeof data.public_repos === "number") {
        el.textContent = String(data.public_repos);
      }
    })
    .catch(() => {});
})();
