(() => {
  const PROJECTS = {
    "ai-gateway": {
      meta: "AI & Systems · Featured · 2026",
      title: "Zero-Trust AI Agent Gateway",
      summary: "Drop-in OpenAI-compatible proxy that treats AI agents as untrusted principals with cryptographic identity, tool policies, pre-egress PII protection, and tamper-evident auditing.",
      context: "Sharing raw provider API keys across autonomous scripts and agents creates huge blast radius, zero cost attribution, and no defense against prompt-induced tool abuse or silent log tampering.",
      highlights: [
        "Issues short-lived Ed25519 (EdDSA) scoped JWTs with /.well-known/jwks.json discovery, per-tool 403 authorization, anti-escalation scope narrowing, and instant jti revocation via Valkey pub/sub.",
        "Distributed Aiven PostgreSQL 18.7 + local Valkey 8 stack (~41 MiB gateway + 6 MiB cache RAM on Raspberry Pi 4): atomic Lua token-bucket rate limits, exact + semantic response cache (multimodal image_url bypass to prevent cross-image poisoning), and circuit-breaker failover.",
        "Native upstream SSE pass-through measuring live TTFT (639 ms on gemini-2.5-flash) and verified k6 load test: 1,528 reqs at 61.1 req/s, 0% errors, and all 1,549 advisory-locked SHA-256 + Ed25519 audit links verified intact after cloud DB migration."
      ],
      tags: ["TypeScript", "Fastify", "PostgreSQL", "Valkey", "Ed25519", "Docker", "k6"],
      links: [
        { label: "Live Gateway", href: "https://ai.sombee.dev" },
        { label: "GitHub Repo", href: "https://github.com/som-bee/ai-gateway" },
        { label: "Architecture Docs", href: "https://github.com/som-bee/ai-gateway/blob/main/docs/architecture.md" }
      ]
    },
    "green-mates-field": {
      meta: "AI & Web · Featured · 2026",
      title: "Aranya — Biodiversity Field PWA",
      summary: "Offline-first Progressive Web App for field biodiversity documentation with direct Cloudflare R2 uploads, managed PostGIS spatial storage, real-time SSE updates, and human-in-the-loop AI species triage.",
      context: "Field volunteers in low-signal wetlands and woodlands need fast offline capture, accurate EXIF location tracking, conservation-safe GPS fuzzing, and reliable AI assistance without exposing raw LLM keys or losing data.",
      highlights: [
        "Field Archive Dark & Herbarium Light dual-theme UI featuring the custom Wetland Crest SVG mark and Tiro Bangla (অরণ্য) + Fraunces editorial typography, modular React views, symmetric mobile shutter dock, and zero-cache service worker rollout headers.",
        "Offline-first capture pipeline: on-device JPEG EXIF GPS/date extraction, WebP compression, IndexedDB v2 queue + cached Bengali/English species guide, direct presigned Cloudflare R2 uploads, and PostgreSQL FOR UPDATE SKIP LOCKED worker jobs.",
        "Real-time Postgres LISTEN/NOTIFY → SSE event stream, perceptual dHash duplicate flagging (Hamming ≤ 12 catches handheld re-shots), pinch-zoom review lightbox, AI Top-1 accuracy & confusion-pair eval dashboard, strict CA TLS Aiven PostGIS 3.6.4, and role-safe hard deletion with full R2 cleanup."
      ],
      tags: ["TypeScript", "React", "PostGIS", "Cloudflare R2", "SSE", "PWA", "AI Vision"],
      links: [
        { label: "Live App", href: "https://aranya.greenmates.org" },
        { label: "GitHub Repo", href: "https://github.com/som-bee/green-mates-field" },
        { label: "Architecture Docs", href: "https://github.com/som-bee/green-mates-field/blob/main/docs/architecture.md" }
      ]
    },
    "did-suite": {
      meta: "Identity & Security · 2025",
      title: "DID & Verifiable Credentials Suite",
      summary: "Containerized digital identity stack covering credential issuance, wallet mediation, and standards-based OIDC authentication.",
      context: "Exploring open standards-based digital identity without forcing issuers or users into closed, brittle silos.",
      highlights: [
        "Worked across open-source components including Inji Certify, Inji Web, and Mimoto.",
        "Built a repeatable eSignet Docker Compose environment and digital credential plugin.",
        "Focused on clean protocol handoffs between issuer, wallet, and verifier."
      ],
      tags: ["Java", "TypeScript", "Docker", "DID", "OIDC", "eSignet"],
      links: [
        { label: "DID Repo", href: "https://github.com/som-bee/DID" },
        { label: "eSignet Compose", href: "https://github.com/som-bee/esignet-docker-compose" },
        { label: "Credential Plugin", href: "https://github.com/som-bee/digital-credential-plugin" }
      ]
    },
    "arm-homelab": {
      meta: "Systems & DevOps · 2026",
      title: "Self-Hosted ARM Setup",
      summary: "Multi-node Linux environment with encrypted mesh networking, zero open router ports, and automated off-node backups.",
      context: "Run useful personal services reliably on modest low-power hardware without exposing administrative surfaces to the public internet.",
      highlights: [
        "Declarative Docker Compose stacks with bounded log rotation and health checks.",
        "Private-by-default mesh VPN networking with selective zero-trust HTTPS ingress.",
        "Automated security updates and weekly cross-node configuration backups."
      ],
      tags: ["Linux", "Docker", "Mesh VPN", "Zero Trust", "Backups"],
      links: [{ label: "GitHub Profile", href: "https://github.com/som-bee" }]
    },
    "kafka-poc": {
      meta: "Systems · 2025",
      title: "Multimodule POC with Kafka",
      summary: "Decoupled event-streaming proof of concept separating producers and consumers behind explicit topic contracts.",
      context: "Tightly coupled synchronous chains create brittle failure cascades as services grow.",
      highlights: [
        "Structured independent modules communicating over well-defined Kafka topics.",
        "Demonstrates asynchronous decoupling, failure isolation, and straightforward local testing."
      ],
      tags: ["Apache Kafka", "Event-Driven", "Multi-Module", "Architecture"],
      links: [{ label: "View Repository", href: "https://github.com/som-bee/multimodule-poc-with-kafka" }]
    },
    "green-mates": {
      meta: "Web & Community · 2024–2025",
      title: "Tarakeshwar Green Mates Portal",
      summary: "Public website and member portal supporting People's Biodiversity Register documentation and ecology outreach.",
      context: "Community conservation work needed a practical, accessible web home to publish programs and coordinate contributors.",
      highlights: [
        "Built and maintained both the TypeScript member portal and public website.",
        "Supports ongoing local biodiversity documentation and awareness initiatives."
      ],
      tags: ["TypeScript", "Web Portal", "Community", "Ecology"],
      links: [
        { label: "Portal Repo", href: "https://github.com/som-bee/green-mates-portal" },
        { label: "Website Repo", href: "https://github.com/som-bee/tgm-web" }
      ]
    },
    "cheque-validation": {
      meta: "Security Research · 2023",
      title: "Banking Cheque Validation",
      summary: "Final-year project combining transform-domain image steganography and digital signatures for multi-layer tamper detection.",
      context: "Physical and scanned banking cheques remain vulnerable to subtle post-issuance modification.",
      highlights: [
        "Embedded verification metadata inside cheque imagery using transform-domain steganography.",
        "Paired image validation with cryptographic digital signatures to detect edits.",
        "Includes companion experiments covering LSB steganography and signature algorithms."
      ],
      tags: ["Java", "Steganography", "Digital Signatures", "Crypto"],
      links: [
        { label: "Main Project", href: "https://github.com/som-bee/image-validation-with-transform-domain-steganography" },
        { label: "Signature Algos", href: "https://github.com/som-bee/digital-signature-algorithms" }
      ]
    },
    "sql-csv-ftp": {
      meta: "Automation · 2023",
      title: "SQL → CSV → FTP Pipeline",
      summary: "Automated .NET utility extracting relational datasets, formatting CSV exports, and transferring artifacts over FTP.",
      context: "Manual recurring database exports and uploads are repetitive and error-prone.",
      highlights: [
        "Streamlined query retrieval, structured CSV generation, and FTP upload in one utility.",
        "Built with C# and .NET for reliable scheduled execution."
      ],
      tags: ["C#", ".NET", "SQL", "CSV", "FTP"],
      links: [{ label: "View Repository", href: "https://github.com/som-bee/Data-Retrieval-Transfer-SQL-CSV-FTP" }]
    }
  };

  const CAPABILITIES = {
    backend: {
      tags: ["C#", ".NET", "ASP.NET MVC", "Web API", "Java", "Python", "C"],
      desc: "Day-to-day server-side engineering focused on clean REST APIs, maintainable C# / .NET applications, Java identity tooling, and automated backend utilities."
    },
    frontend: {
      tags: ["TypeScript", "JavaScript", "React", "Optimizely / Episerver CMS", "HTML & CSS"],
      desc: "Responsive web interfaces, modular component architecture, and enterprise CMS delivery including end-to-end content workflows."
    },
    data: {
      tags: ["SQL Server", "PostgreSQL", "MySQL", "MongoDB", "Apache Kafka"],
      desc: "Relational modeling, scheduled data extraction pipelines, document stores, and event-driven asynchronous messaging between decoupled modules."
    },
    infra: {
      tags: ["Linux", "Docker", "Mesh VPN", "Zero-Trust Tunnels", "Git", "CI/CD"],
      desc: "Declarative containerized deployments on modest ARM hardware with private-by-default networking, automatic updates, and cross-node backups."
    }
  };

  // Year & Kolkata IST clock
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const clockEl = document.getElementById("istClock");
  function updateClock() {
    if (!clockEl) return;
    try {
      const fmt = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      });
      clockEl.textContent = `${fmt.format(new Date())} IST`;
    } catch (_) {}
  }
  updateClock();
  setInterval(updateClock, 30000);

  // Theme toggle
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      if (themeMeta) themeMeta.setAttribute("content", next === "light" ? "#f5f5f7" : "#09090b");
      try { localStorage.setItem("sombee-theme-v5", next); } catch (_) {}
      readCanvasPalette();
    });
  }

  // Refined interactive Hex Lattice Canvas
  const canvas = document.getElementById("hexCanvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const pulseReadout = document.getElementById("pulseReadout");
  let pts = [];
  let pulses = [];
  let pointer = { x: -999, y: -999, active: false };
  let pal = { node: "rgba(255,255,255,0.16)", line: "rgba(255,255,255,0.06)", accent: "#60a5fa" };

  function readCanvasPalette() {
    const isLight = root.getAttribute("data-theme") === "light";
    pal = isLight
      ? { node: "rgba(17,17,19,0.18)", line: "rgba(17,17,19,0.06)", accent: "#2563eb" }
      : { node: "rgba(244,244,245,0.18)", line: "rgba(244,244,245,0.06)", accent: "#60a5fa" };
  }
  readCanvasPalette();

  function buildLattice() {
    if (!canvas || !ctx) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(240, rect.width);
    const h = Math.max(220, rect.height);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    pts = [];
    const stepX = 38;
    const stepY = 33;
    const cols = Math.ceil(w / stepX) + 1;
    const rows = Math.ceil(h / stepY) + 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        pts.push({
          x: c * stepX + (r % 2 === 1 ? stepX / 2 : 0),
          y: r * stepY + 12,
          r, c
        });
      }
    }
  }

  if (canvas && ctx) {
    buildLattice();
    window.addEventListener("resize", buildLattice);

    canvas.addEventListener("pointermove", (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = true;
    });
    canvas.addEventListener("pointerleave", () => { pointer.active = false; });
    canvas.addEventListener("click", (e) => {
      const r = canvas.getBoundingClientRect();
      pulses.push({ x: e.clientX - r.left, y: e.clientY - r.top, radius: 4, max: 300, alpha: 1 });
      if (pulseReadout) pulseReadout.textContent = "signal sent";
      setTimeout(() => {
        if (pulseReadout && pulses.length === 0) pulseReadout.textContent = "interactive";
      }, 1200);
    });

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let t = 0;

    function hexPath(x, y, size) {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i + Math.PI / 6;
        const px = x + Math.cos(a) * size;
        const py = y + Math.sin(a) * size;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }

    function draw() {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      t += reduced ? 0 : 0.014;

      for (let i = pulses.length - 1; i >= 0; i--) {
        pulses[i].radius += 3.6;
        pulses[i].alpha = Math.max(0, 1 - pulses[i].radius / pulses[i].max);
        if (pulses[i].alpha <= 0) pulses.splice(i, 1);
      }

      // Faint neighboring edges
      ctx.strokeStyle = pal.line;
      ctx.lineWidth = 1;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          if (dx * dx + dy * dy < 1700) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Hex nodes
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        let glow = (Math.sin(p.c * 0.42 + t) * Math.cos(p.r * 0.48 - t * 0.7) + 1) * 0.14;

        if (pointer.active) {
          const d = Math.hypot(p.x - pointer.x, p.y - pointer.y);
          if (d < 120) glow += (1 - d / 120) * 0.85;
        }

        for (let k = 0; k < pulses.length; k++) {
          const pu = pulses[k];
          const d = Math.abs(Math.hypot(p.x - pu.x, p.y - pu.y) - pu.radius);
          if (d < 26) glow += (1 - d / 26) * pu.alpha * 0.95;
        }

        glow = Math.min(1, glow);
        const size = 5 + glow * 5.2;
        hexPath(p.x, p.y, size);
        if (glow > 0.34) {
          ctx.strokeStyle = pal.accent;
          ctx.globalAlpha = 0.28 + glow * 0.72;
          ctx.lineWidth = 1.25;
          ctx.stroke();
          ctx.fillStyle = pal.accent;
          ctx.globalAlpha = glow * 0.18;
          ctx.fill();
        } else {
          ctx.strokeStyle = pal.node;
          ctx.globalAlpha = 0.75;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;

      if (!reduced) requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  // Cursor spotlight on bento cards
  const cards = Array.from(document.querySelectorAll(".bento-card"));
  cards.forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  // Project filters
  document.querySelectorAll(".seg-filter:not(.cap-tabs) .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.getAttribute("data-filter");
      document.querySelectorAll(".seg-filter:not(.cap-tabs) .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
      cards.forEach((card) => {
        const cats = (card.getAttribute("data-category") || "").split(/\s+/);
        const show = f === "all" || cats.includes(f);
        card.classList.toggle("hidden", !show);
      });
    });
  });

  // Capabilities tabs
  const capTags = document.getElementById("capTags");
  const capDesc = document.getElementById("capDesc");
  function renderCap(key) {
    const item = CAPABILITIES[key];
    if (!item || !capTags || !capDesc) return;
    capTags.innerHTML = "";
    item.tags.forEach((t) => {
      const sp = document.createElement("span");
      sp.textContent = t;
      capTags.appendChild(sp);
    });
    capDesc.textContent = item.desc;
  }
  renderCap("backend");

  document.querySelectorAll(".cap-tabs .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-cap");
      document.querySelectorAll(".cap-tabs .seg-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderCap(key);
    });
  });

  // Case study sheet
  const sheet = document.getElementById("sheet");
  const backdrop = document.getElementById("backdrop");
  const closeBtn = document.getElementById("sheetClose");
  let lastFocus = null;

  function openSheet(id) {
    const p = PROJECTS[id];
    if (!p || !sheet || !backdrop) return;
    lastFocus = document.activeElement;
    document.getElementById("sheetMeta").textContent = p.meta;
    document.getElementById("sheetTitle").textContent = p.title;
    document.getElementById("sheetSummary").textContent = p.summary;
    document.getElementById("sheetContext").textContent = p.context;

    const ul = document.getElementById("sheetHighlights");
    ul.innerHTML = "";
    p.highlights.forEach((h) => {
      const li = document.createElement("li");
      li.textContent = h;
      ul.appendChild(li);
    });

    const tags = document.getElementById("sheetTags");
    tags.innerHTML = "";
    p.tags.forEach((t) => {
      const sp = document.createElement("span");
      sp.textContent = t;
      tags.appendChild(sp);
    });

    const links = document.getElementById("sheetLinks");
    links.innerHTML = "";
    p.links.forEach((l, idx) => {
      const a = document.createElement("a");
      a.href = l.href;
      a.target = "_blank";
      a.rel = "noopener";
      a.className = idx === 0 ? "btn btn-primary" : "btn btn-ghost";
      a.textContent = `${l.label} ↗`;
      links.appendChild(a);
    });

    sheet.hidden = false;
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeSheet() {
    if (!sheet || !backdrop) return;
    sheet.hidden = true;
    backdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  cards.forEach((card) => {
    const id = card.getAttribute("data-project");
    card.addEventListener("click", () => openSheet(id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openSheet(id);
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeSheet);
  if (backdrop) backdrop.addEventListener("click", closeSheet);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sheet && !sheet.hidden) closeSheet();
  });

  // Copy email toast
  const toast = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2000);
  }

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-email");
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        showToast("Email copied to clipboard");
      } catch (_) {
        showToast(email);
      }
    });
  });

  // Live GitHub repo count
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
