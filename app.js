(() => {
  const SPECS = {
    "did-suite": {
      code: "C-01",
      meta: "IDENTITY & SECURITY · 2025",
      title: "DID & Verifiable Credentials",
      summary: "Containerized digital identity stack covering credential issuance, wallet mediation, and OIDC auth flows.",
      context: "Exploring open standards-based digital identity without locking issuers or users into closed silos.",
      highlights: [
        "Worked across open-source components including Inji Certify, Inji Web, and Mimoto.",
        "Built a repeatable eSignet Docker Compose lab and digital credential plugin.",
        "Focused on clean protocol handoffs between issuer, wallet, and verifier."
      ],
      tags: ["JAVA", "TYPESCRIPT", "DOCKER", "DID", "OIDC", "ESIGNET"],
      links: [
        { label: "DID REPO", href: "https://github.com/som-bee/DID" },
        { label: "ESIGNET COMPOSE", href: "https://github.com/som-bee/esignet-docker-compose" },
        { label: "CREDENTIAL PLUGIN", href: "https://github.com/som-bee/digital-credential-plugin" }
      ]
    },
    "arm-homelab": {
      code: "C-02",
      meta: "SYSTEMS & DEVOPS · 2026",
      title: "Self-Hosted ARM Setup",
      summary: "Multi-node Linux setup over encrypted mesh VPN with zero open router ports and off-node backups.",
      context: "Keep personal services dependable on modest low-power hardware without exposing admin panels to the public web.",
      highlights: [
        "Declarative Docker Compose stacks with capped log rotation and health checks.",
        "Encrypted mesh VPN networking with selective zero-trust HTTPS ingress.",
        "Automated security updates and weekly cross-node configuration backups."
      ],
      tags: ["LINUX", "DOCKER", "MESH VPN", "ZERO TRUST", "BACKUPS"],
      links: [
        { label: "GITHUB PROFILE", href: "https://github.com/som-bee" }
      ]
    },
    "kafka-poc": {
      code: "C-03",
      meta: "SYSTEMS · 2025",
      title: "Multimodule POC with Kafka",
      summary: "Multi-module proof of concept demonstrating asynchronous event streaming and decoupled topic boundaries.",
      context: "Synchronous request chains create brittle failure cascades as services grow.",
      highlights: [
        "Structured independent modules communicating through clear Kafka topic contracts.",
        "Demonstrates producer/consumer decoupling, isolation, and local testability."
      ],
      tags: ["APACHE KAFKA", "EVENT-DRIVEN", "MULTI-MODULE", "ARCHITECTURE"],
      links: [
        { label: "VIEW REPO", href: "https://github.com/som-bee/multimodule-poc-with-kafka" }
      ]
    },
    "green-mates": {
      code: "C-04",
      meta: "WEB & COMMUNITY · 2024–2025",
      title: "Tarakeshwar Green Mates",
      summary: "Public website and member portal supporting People's Biodiversity Register documentation and ecology outreach.",
      context: "Community conservation work needed a practical web home to publish programs and coordinate contributors.",
      highlights: [
        "Built and maintained the TypeScript member portal and public website.",
        "Supports ongoing local biodiversity documentation and awareness drives."
      ],
      tags: ["TYPESCRIPT", "WEB PORTAL", "COMMUNITY", "ECOLOGY"],
      links: [
        { label: "PORTAL REPO", href: "https://github.com/som-bee/green-mates-portal" },
        { label: "WEBSITE REPO", href: "https://github.com/som-bee/tgm-web" }
      ]
    },
    "cheque-validation": {
      code: "C-05",
      meta: "SECURITY RESEARCH · 2023",
      title: "Banking Cheque Validation",
      summary: "Final-year project combining transform-domain image steganography and digital signatures to spot tampered cheques.",
      context: "Scanned and physical cheques remain vulnerable to subtle post-issuance edits.",
      highlights: [
        "Embedded verification metadata using transform-domain image steganography.",
        "Paired image validation with cryptographic digital signatures.",
        "Includes companion experiments in LSB steganography and signature algorithms."
      ],
      tags: ["JAVA", "STEGANOGRAPHY", "DIGITAL SIGNATURES", "CRYPTO"],
      links: [
        { label: "MAIN PROJECT", href: "https://github.com/som-bee/image-validation-with-transform-domain-steganography" },
        { label: "SIGNATURE ALGOS", href: "https://github.com/som-bee/digital-signature-algorithms" }
      ]
    },
    "sql-csv-ftp": {
      code: "C-06",
      meta: "AUTOMATION · 2023",
      title: "SQL → CSV → FTP Pipeline",
      summary: "Automated .NET utility extracting relational records, writing CSV exports, and transferring over FTP.",
      context: "Recurring manual database exports and file uploads are slow and error-prone.",
      highlights: [
        "Combines SQL extraction, CSV formatting, and FTP transfer into one repeatable utility.",
        "Designed for straightforward scheduling and maintenance in C# / .NET."
      ],
      tags: ["C#", ".NET", "SQL", "CSV", "FTP"],
      links: [
        { label: "VIEW REPO", href: "https://github.com/som-bee/Data-Retrieval-Transfer-SQL-CSV-FTP" }
      ]
    }
  };

  // Optional Web Audio hardware click synth (muted by default)
  let sfxOn = false;
  let audioCtx = null;
  function blip(freq = 520, dur = 0.045, type = "square") {
    if (!sfxOn) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.035, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch (_) {}
  }

  const sfxBtn = document.getElementById("sfxToggle");
  if (sfxBtn) {
    sfxBtn.addEventListener("click", () => {
      sfxOn = !sfxOn;
      sfxBtn.setAttribute("aria-pressed", String(sfxOn));
      sfxBtn.textContent = sfxOn ? "SFX: ON" : "SFX: OFF";
      if (sfxOn) blip(660, 0.06, "triangle");
    });
  }

  // HUD toast
  const toast = document.getElementById("hudToast");
  let toastTimer = null;
  function hud(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1900);
  }

  // Footer year & live IST clock with seconds
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const clockEl = document.getElementById("istClock");
  function tickClock() {
    if (!clockEl) return;
    try {
      const fmt = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      });
      clockEl.textContent = `${fmt.format(new Date())} IST`;
    } catch (_) {}
  }
  tickClock();
  setInterval(tickClock, 1000);

  // Palette switcher (DRF / FLD / BLP + keyboard 1/2/3)
  const root = document.documentElement;
  const palColors = { drafting: "#ece9e0", field: "#101914", blueprint: "#0e2a66" };
  const palNames = { drafting: "DRAFTING", field: "FIELD", blueprint: "BLUEPRINT" };
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function setPalette(p, announce = false) {
    if (!palColors[p]) return;
    root.setAttribute("data-palette", p);
    if (themeMeta) themeMeta.setAttribute("content", palColors[p]);
    document.querySelectorAll(".pal-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-palette") === p);
    });
    try { localStorage.setItem("sombee-palette-v4", p); } catch (_) {}
    refreshCanvasColors();
    if (announce) {
      blip(p === "drafting" ? 440 : p === "field" ? 540 : 640, 0.055, "triangle");
      hud(`INK MODE -> ${palNames[p]}`);
    }
  }

  document.querySelectorAll(".pal-btn").forEach((btn) => {
    btn.addEventListener("click", () => setPalette(btn.getAttribute("data-palette"), true));
  });
  setPalette(root.getAttribute("data-palette") || "drafting", false);

  document.addEventListener("keydown", (e) => {
    if (["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) return;
    if (e.key === "1") setPalette("drafting", true);
    if (e.key === "2") setPalette("field", true);
    if (e.key === "3") setPalette("blueprint", true);
  });

  // INTERACTIVE HEX SIGNAL CANVAS
  const canvas = document.getElementById("hexCanvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const pulseCounter = document.getElementById("pulseCounter");
  let nodes = [];
  let pulses = [];
  let pulseCount = 0;
  let canvasMode = "wave";
  let pointer = { x: -999, y: -999, active: false };
  let cColors = { bg: "#121212", node: "#3a3a37", line: "rgba(255,255,255,0.14)", hot: "#c8f03a", pulse: "#ff4f1f" };

  function refreshCanvasColors() {
    const cs = getComputedStyle(root);
    cColors = {
      bg: cs.getPropertyValue("--canvas-bg").trim() || "#121212",
      node: cs.getPropertyValue("--canvas-node").trim() || "#3a3a37",
      line: cs.getPropertyValue("--canvas-line").trim() || "rgba(255,255,255,0.14)",
      hot: cs.getPropertyValue("--canvas-hot").trim() || "#c8f03a",
      pulse: cs.getPropertyValue("--canvas-pulse").trim() || "#ff4f1f"
    };
  }
  refreshCanvasColors();

  function buildHexGrid() {
    if (!canvas) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(240, rect.width);
    const h = Math.max(220, rect.height);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    nodes = [];
    const stepX = 36;
    const stepY = 31;
    const cols = Math.ceil(w / stepX) + 1;
    const rows = Math.ceil(h / stepY) + 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * stepX + (r % 2 === 1 ? stepX * 0.5 : 0) - 6;
        const y = r * stepY + 12;
        nodes.push({ x, y, r, c });
      }
    }
  }

  function emitPulse(x, y) {
    pulses.push({ x, y, radius: 4, max: 320, alpha: 1 });
    pulseCount += 1;
    if (pulseCounter) {
      pulseCounter.textContent = `${String(pulseCount).padStart(3, "0")} PULSES`;
    }
    blip(320 + (pulseCount % 5) * 90, 0.07, "sine");
  }

  if (canvas && ctx) {
    buildHexGrid();
    window.addEventListener("resize", buildHexGrid);

    canvas.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    });
    canvas.addEventListener("pointerleave", () => {
      pointer.active = false;
    });
    canvas.addEventListener("click", (e) => {
      const rect = canvas.getBoundingClientRect();
      emitPulse(e.clientX - rect.left, e.clientY - rect.top);
    });

    document.querySelectorAll(".bay-btn[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        canvasMode = btn.getAttribute("data-mode");
        document.querySelectorAll(".bay-btn[data-mode]").forEach((b) => b.classList.toggle("active", b === btn));
        blip(480, 0.04, "square");
      });
    });

    const fireBtn = document.getElementById("firePulse");
    if (fireBtn) {
      fireBtn.addEventListener("click", () => {
        const rect = canvas.getBoundingClientRect();
        emitPulse(rect.width * (0.25 + Math.random() * 0.5), rect.height * (0.25 + Math.random() * 0.5));
      });
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let t = 0;

    function drawHex(cx, cy, size) {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i + Math.PI / 6;
        const px = cx + Math.cos(a) * size;
        const py = cy + Math.sin(a) * size;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }

    function render() {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.fillStyle = cColors.bg;
      ctx.fillRect(0, 0, w, h);

      t += reduced ? 0 : 0.025;

      // Update pulses
      for (let i = pulses.length - 1; i >= 0; i--) {
        pulses[i].radius += 4.6;
        pulses[i].alpha = Math.max(0, 1 - pulses[i].radius / pulses[i].max);
        if (pulses[i].alpha <= 0) pulses.splice(i, 1);
      }

      // Draw mesh connections when in mesh mode
      if (canvasMode === "mesh") {
        ctx.strokeStyle = cColors.line;
        ctx.lineWidth = 1;
        for (let i = 0; i < nodes.length; i++) {
          const a = nodes[i];
          for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            if (dx * dx + dy * dy < 1750) {
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }

      // Draw hex cells
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        let energy = 0;

        if (canvasMode === "wave") {
          energy += (Math.sin(n.c * 0.45 + t) * Math.cos(n.r * 0.45 - t * 0.8) + 1) * 0.22;
        } else {
          energy += 0.14;
        }

        if (pointer.active) {
          const d = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (d < 110) energy += (1 - d / 110) * 0.85;
        }

        let pulseHit = 0;
        for (let p = 0; p < pulses.length; p++) {
          const pu = pulses[p];
          const d = Math.abs(Math.hypot(n.x - pu.x, n.y - pu.y) - pu.radius);
          if (d < 28) pulseHit = Math.max(pulseHit, (1 - d / 28) * pu.alpha);
        }

        const size = 4 + Math.min(1, energy) * 6.5 + pulseHit * 6;
        drawHex(n.x, n.y, size);
        if (pulseHit > 0.2) {
          ctx.fillStyle = cColors.pulse;
          ctx.globalAlpha = Math.min(1, 0.35 + pulseHit * 0.65);
          ctx.fill();
        } else if (energy > 0.45) {
          ctx.fillStyle = cColors.hot;
          ctx.globalAlpha = Math.min(0.95, energy);
          ctx.fill();
        } else {
          ctx.strokeStyle = cColors.node;
          ctx.lineWidth = 1.1;
          ctx.globalAlpha = 0.85;
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;

      if (!reduced) requestAnimationFrame(render);
    }
    requestAnimationFrame(render);
  }

  // DRAGGABLE STICKERS (Pointer Events)
  const resetBtn = document.getElementById("resetStickers");
  const stickers = Array.from(document.querySelectorAll("[data-sticker]"));
  let movedAny = false;

  stickers.forEach((stk) => {
    let startX = 0, startY = 0, origX = 0, origY = 0, dragging = false;

    stk.addEventListener("pointerdown", (e) => {
      dragging = true;
      stk.classList.add("dragging");
      stk.setPointerCapture(e.pointerId);
      const tx = Number(stk.dataset.tx || 0);
      const ty = Number(stk.dataset.ty || 0);
      startX = e.clientX;
      startY = e.clientY;
      origX = tx;
      origY = ty;
      blip(420, 0.03, "triangle");
    });

    stk.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = origX + (e.clientX - startX);
      const dy = origY + (e.clientY - startY);
      stk.dataset.tx = String(dx);
      stk.dataset.ty = String(dy);
      stk.style.transform = `translate3d(${dx}px, ${dy}px, 0) rotate(${((dx % 7) - 3).toFixed(1)}deg)`;
      if (!movedAny && (Math.abs(e.clientX - startX) > 4 || Math.abs(e.clientY - startY) > 4)) {
        movedAny = true;
        if (resetBtn) resetBtn.hidden = false;
      }
    });

    const stopDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      stk.classList.remove("dragging");
      try { stk.releasePointerCapture(e.pointerId); } catch (_) {}
      blip(280, 0.035, "sine");
    };
    stk.addEventListener("pointerup", stopDrag);
    stk.addEventListener("pointercancel", stopDrag);
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      stickers.forEach((stk) => {
        stk.dataset.tx = "0";
        stk.dataset.ty = "0";
        stk.style.transform = "";
      });
      movedAny = false;
      resetBtn.hidden = true;
      blip(600, 0.04, "square");
      hud("STICKERS RESET");
    });
  }

  // CARTRIDGE FILTERS
  const carts = Array.from(document.querySelectorAll(".cartridge"));
  document.querySelectorAll(".sw-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.getAttribute("data-filter");
      document.querySelectorAll(".sw-btn").forEach((b) => b.classList.toggle("active", b === btn));
      carts.forEach((c) => c.classList.toggle("hidden", f !== "all" && c.getAttribute("data-category") !== f));
      blip(500, 0.035, "square");
    });
  });

  // SPEC SHEET DRAWER
  const drawer = document.getElementById("specDrawer");
  const backdrop = document.getElementById("backdrop");
  const closeBtn = document.getElementById("specClose");
  let lastFocus = null;

  function openSpec(id) {
    const s = SPECS[id];
    if (!s || !drawer || !backdrop) return;
    lastFocus = document.activeElement;
    document.getElementById("specCode").textContent = s.code;
    document.getElementById("specMeta").textContent = s.meta;
    document.getElementById("specTitle").textContent = s.title;
    document.getElementById("specSummary").textContent = s.summary;
    document.getElementById("specContext").textContent = s.context;

    const ul = document.getElementById("specHighlights");
    ul.innerHTML = "";
    s.highlights.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      ul.appendChild(li);
    });

    const tags = document.getElementById("specTags");
    tags.innerHTML = "";
    s.tags.forEach((t) => {
      const sp = document.createElement("span");
      sp.textContent = t;
      tags.appendChild(sp);
    });

    const links = document.getElementById("specLinks");
    links.innerHTML = "";
    s.links.forEach((l, i) => {
      const a = document.createElement("a");
      a.href = l.href;
      a.target = "_blank";
      a.rel = "noopener";
      a.className = i === 0 ? "btn btn-primary" : "btn btn-ghost";
      a.textContent = `${l.label} ↗`;
      links.appendChild(a);
    });

    drawer.hidden = false;
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    blip(620, 0.05, "triangle");
    closeBtn.focus();
  }

  function closeSpec() {
    if (!drawer || !backdrop) return;
    drawer.hidden = true;
    backdrop.hidden = true;
    document.body.style.overflow = "";
    blip(320, 0.04, "sine");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  carts.forEach((c) => {
    const id = c.getAttribute("data-project");
    c.addEventListener("click", () => openSpec(id));
    c.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openSpec(id);
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeSpec);
  if (backdrop) backdrop.addEventListener("click", closeSpec);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer && !drawer.hidden) closeSpec();
  });

  // KEYCAP SOUNDBOARD
  const lcdText = document.getElementById("lcdText");
  const keycaps = Array.from(document.querySelectorAll(".keycap"));
  keycaps.forEach((kc, idx) => {
    const activate = () => {
      keycaps.forEach((k) => k.classList.toggle("active", k === kc));
      if (lcdText) {
        lcdText.textContent = `[${kc.getAttribute("data-key")}] ${kc.getAttribute("data-info")}`;
      }
      blip(260 + idx * 45, 0.05, "square");
    };
    kc.addEventListener("click", activate);
    kc.addEventListener("mouseenter", activate);
  });

  // Subtle tilt on offline field card
  const fCard = document.getElementById("fieldCard");
  if (fCard && window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
    fCard.addEventListener("mousemove", (e) => {
      const r = fCard.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -6;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 6;
      fCard.style.transform = `perspective(700px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
    });
    fCard.addEventListener("mouseleave", () => {
      fCard.style.transform = "";
    });
  }

  // Copy email buttons
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-email");
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        blip(740, 0.06, "triangle");
        hud("COPIED EMAIL TO CLIPBOARD");
      } catch (_) {
        hud(email);
      }
    });
  });

  // Live GitHub repo count
  fetch("https://api.github.com/users/som-bee")
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (!data || typeof data.public_repos !== "number") return;
      const n = String(data.public_repos);
      const rc = document.getElementById("repoCount");
      const rb = document.getElementById("repoBadge");
      if (rc) rc.textContent = n;
      if (rb) rb.textContent = `${n} REPOS`;
    })
    .catch(() => {});
})();
