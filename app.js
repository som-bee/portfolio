(() => {
  const DOSSIERS = {
    "did-suite": {
      index: "01",
      meta: "Identity & Security · 2025",
      title: "DID & Verifiable Credentials Suite",
      summary: "End-to-end exploration of decentralized digital identity, credential issuance, wallet mediation, and standards-based authentication.",
      problem: "Modern digital identity needs verifiable trust without forcing users or issuers into closed, brittle silos.",
      highlights: [
        "Worked across open-source credential components including Inji Certify, Inji Web, and Mimoto.",
        "Built and tested a digital credential plugin and eSignet containerized lab stack.",
        "Focused on repeatable Docker Compose environments and clean protocol handoffs."
      ],
      tags: ["Java", "TypeScript", "Docker", "DID", "OIDC", "eSignet"],
      links: [
        { label: "DID Repo", href: "https://github.com/som-bee/DID" },
        { label: "eSignet Compose", href: "https://github.com/som-bee/esignet-docker-compose" },
        { label: "Credential Plugin", href: "https://github.com/som-bee/digital-credential-plugin" }
      ]
    },
    "arm-homelab": {
      index: "02",
      meta: "Systems & DevOps · 2026",
      title: "Self-Hosted ARM Infrastructure",
      summary: "A quiet, declarative multi-node Linux environment built for everyday reliability, privacy, and zero open router ports.",
      problem: "Run useful personal services reliably on modest low-power hardware without exposing administrative surfaces to the public internet.",
      highlights: [
        "Declarative Docker Compose stacks with capped log rotation and health checks.",
        "Private-by-default networking over an encrypted mesh VPN with selective zero-trust HTTPS ingress.",
        "Automated weekly backups replicated across nodes plus continuous resource observability."
      ],
      tags: ["Linux", "Docker", "Mesh VPN", "Zero Trust", "Backups", "Observability"],
      links: [
        { label: "GitHub Profile", href: "https://github.com/som-bee" }
      ]
    },
    "kafka-poc": {
      index: "03",
      meta: "Systems · 2025",
      title: "Multimodule POC with Kafka",
      summary: "Multi-module architecture proof of concept demonstrating asynchronous event streaming with Apache Kafka.",
      problem: "Tightly coupled request-response calls create brittle failure cascades as distributed services grow.",
      highlights: [
        "Structured independent modules communicating through well-defined Kafka event contracts.",
        "Explored producer/consumer decoupling, failure isolation, and scalable topic flows."
      ],
      tags: ["Apache Kafka", "Event-Driven", "Multi-Module", "Architecture"],
      links: [
        { label: "View Repository", href: "https://github.com/som-bee/multimodule-poc-with-kafka" }
      ]
    },
    "green-mates": {
      index: "04",
      meta: "Web & Community · 2024–2025",
      title: "Tarakeshwar Green Mates Portal",
      summary: "Public website and portal built for a community environmental organization focused on biodiversity and wildlife awareness.",
      problem: "Community conservation work needed a clean, accessible digital home to publish initiatives and coordinate contributors.",
      highlights: [
        "Built the organization's TypeScript web portal and public website.",
        "Supports ongoing People's Biodiversity Register (PBR) documentation and outreach programs."
      ],
      tags: ["TypeScript", "Web Portal", "Community", "Conservation"],
      links: [
        { label: "Portal Repo", href: "https://github.com/som-bee/green-mates-portal" },
        { label: "Website Repo", href: "https://github.com/som-bee/tgm-web" }
      ]
    },
    "cheque-validation": {
      index: "05",
      meta: "Security Research · Final Year · 2023",
      title: "Multi-Layer Banking Cheque Validation",
      summary: "Tamper-evident document validation pipeline combining transform-domain image steganography and digital signature verification.",
      problem: "Physical and scanned banking instruments remain vulnerable to subtle post-issuance alteration.",
      highlights: [
        "Embedded verification metadata inside cheque imagery using transform-domain steganography.",
        "Paired image validation with cryptographic digital signatures to detect modification reliably.",
        "Built companion experiments covering LSB steganography and programmatic text placement."
      ],
      tags: ["Java", "Steganography", "Digital Signatures", "Image Processing"],
      links: [
        { label: "Main Project", href: "https://github.com/som-bee/image-validation-with-transform-domain-steganography" },
        { label: "Signature Algos", href: "https://github.com/som-bee/digital-signature-algorithms" }
      ]
    },
    "sql-csv-ftp": {
      index: "06",
      meta: "Automation · 2023",
      title: "SQL → CSV → FTP Data Pipeline",
      summary: "Automated C# / .NET utility for extracting relational records, formatting CSV outputs, and transferring artifacts over FTP.",
      problem: "Manual recurring database exports and file uploads are slow and error-prone.",
      highlights: [
        "Streamlined query retrieval, structured CSV generation, and automated FTP delivery in one repeatable workflow.",
        "Built with C# and .NET for straightforward scheduling and maintenance."
      ],
      tags: ["C#", ".NET", "SQL", "CSV", "FTP"],
      links: [
        { label: "View Repository", href: "https://github.com/som-bee/Data-Retrieval-Transfer-SQL-CSV-FTP" }
      ]
    }
  };

  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Live Kolkata IST clock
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
      clockEl.textContent = `IST ${fmt.format(new Date())}`;
    } catch (_) {}
  }
  updateClock();
  setInterval(updateClock, 30000);

  // Theme toggle (Dark Botanical / Daylight Paper)
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("sombee-theme", next); } catch (_) {}
    });
  }

  // Mobile nav
  const menuBtn = document.getElementById("menuBtn");
  const mainNav = document.getElementById("mainNav");
  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Subtle compass parallax on desktop
  const emblem = document.getElementById("emblemWrap");
  if (emblem && window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
    window.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 14;
      const y = (e.clientY / window.innerHeight - 0.5) * 14;
      emblem.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    }, { passive: true });
  }

  // Work filters
  const cards = Array.from(document.querySelectorAll(".project-card"));
  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-filter");
      document.querySelectorAll(".filter-tab").forEach((t) => t.classList.toggle("active", t === tab));
      cards.forEach((card) => {
        const match = filter === "all" || card.getAttribute("data-category") === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // Grid / Index view toggle
  const container = document.getElementById("projectsContainer");
  document.querySelectorAll(".view-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.getAttribute("data-view");
      document.querySelectorAll(".view-btn").forEach((b) => b.classList.toggle("active", b === btn));
      if (container) {
        container.classList.toggle("view-grid", view === "grid");
        container.classList.toggle("view-list", view === "list");
      }
    });
  });

  // Project Dossier Drawer
  const drawer = document.getElementById("projectDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const closeBtn = document.getElementById("drawerClose");
  let lastFocus = null;

  function openDossier(key) {
    const item = DOSSIERS[key];
    if (!item || !drawer || !backdrop) return;
    lastFocus = document.activeElement;
    document.getElementById("drawerIndex").textContent = item.index;
    document.getElementById("drawerMeta").textContent = item.meta;
    document.getElementById("drawerTitle").textContent = item.title;
    document.getElementById("drawerSummary").textContent = item.summary;
    document.getElementById("drawerProblem").textContent = item.problem;

    const hl = document.getElementById("drawerHighlights");
    hl.innerHTML = "";
    item.highlights.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      hl.appendChild(li);
    });

    const tags = document.getElementById("drawerTags");
    tags.innerHTML = "";
    item.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.textContent = tag;
      tags.appendChild(span);
    });

    const links = document.getElementById("drawerLinks");
    links.innerHTML = "";
    item.links.forEach((l, i) => {
      const a = document.createElement("a");
      a.href = l.href;
      a.target = "_blank";
      a.rel = "noopener";
      a.className = i === 0 ? "btn btn-accent" : "btn btn-outline";
      a.textContent = `${l.label} ↗`;
      links.appendChild(a);
    });

    drawer.hidden = false;
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeDossier() {
    if (!drawer || !backdrop) return;
    drawer.hidden = true;
    backdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  cards.forEach((card) => {
    const key = card.getAttribute("data-project");
    card.addEventListener("click", () => openDossier(key));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDossier(key);
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeDossier);
  if (backdrop) backdrop.addEventListener("click", closeDossier);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer && !drawer.hidden) closeDossier();
  });

  // Copy email + toast
  const toast = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  document.querySelectorAll(".copy-email").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-email");
      try {
        await navigator.clipboard.writeText(email);
        showToast("Copied email to clipboard");
      } catch (_) {
        showToast(email);
      }
    });
  });

  // Live GitHub repo count (graceful fallback to static 19)
  fetch("https://api.github.com/users/som-bee")
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      const repoEl = document.getElementById("repoCount");
      if (repoEl && data && typeof data.public_repos === "number") {
        repoEl.textContent = String(data.public_repos);
      }
    })
    .catch(() => {});

  // Scroll reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }
})();
