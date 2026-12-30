(() => {
  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile nav toggle
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const open = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    navMenu.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  // About tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");
      document.querySelectorAll(".tab-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      document.querySelectorAll(".tab-content").forEach((panel) => {
        panel.classList.toggle("active", panel.id === `tab-${target}`);
      });
    });
  });

  // Project filters
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".project-card").forEach((card) => {
        const show = filter === "all" || card.getAttribute("data-category") === filter;
        card.classList.toggle("hidden", !show);
      });
    });
  });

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
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // Live GitHub stats (gracefully keeps static fallback if rate-limited)
  fetch("https://api.github.com/users/som-bee")
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (!data) return;
      const repoEl = document.getElementById("repoCount");
      const followerEl = document.getElementById("followerCount");
      if (repoEl && typeof data.public_repos === "number") repoEl.textContent = String(data.public_repos);
      if (followerEl && typeof data.followers === "number") followerEl.textContent = String(data.followers);
    })
    .catch(() => {});

  // Tic-Tac-Toe mini-game (nod to the 2023 portfolio)
  const cells = Array.from(document.querySelectorAll(".cell"));
  const statusEl = document.getElementById("gameStatus");
  const scoreXEl = document.getElementById("scoreX");
  const scoreOEl = document.getElementById("scoreO");
  const scoreDEl = document.getElementById("scoreD");
  const resetBtn = document.getElementById("resetGame");

  const WINS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];

  let board = Array(9).fill("");
  let locked = false;
  const score = { X: 0, O: 0, D: 0 };

  function checkWinner(b) {
    for (const line of WINS) {
      const [a, c, d] = line;
      if (b[a] && b[a] === b[c] && b[a] === b[d]) {
        return { player: b[a], line };
      }
    }
    return b.every(Boolean) ? { player: "D", line: [] } : null;
  }

  function render() {
    cells.forEach((cell, i) => {
      cell.textContent = board[i];
      cell.classList.toggle("is-x", board[i] === "X");
      cell.classList.toggle("is-o", board[i] === "O");
      cell.disabled = locked || Boolean(board[i]);
    });
    scoreXEl.textContent = String(score.X);
    scoreOEl.textContent = String(score.O);
    scoreDEl.textContent = String(score.D);
  }

  function pickAiMove() {
    const empty = board.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0);
    // Win if possible
    for (const i of empty) {
      board[i] = "O";
      if (checkWinner(board)?.player === "O") {
        board[i] = "";
        return i;
      }
      board[i] = "";
    }
    // Block player win
    for (const i of empty) {
      board[i] = "X";
      if (checkWinner(board)?.player === "X") {
        board[i] = "";
        return i;
      }
      board[i] = "";
    }
    // Center, corners, then random
    if (empty.includes(4) && Math.random() > 0.2) return 4;
    const corners = empty.filter((i) => [0, 2, 6, 8].includes(i));
    if (corners.length && Math.random() > 0.25) {
      return corners[Math.floor(Math.random() * corners.length)];
    }
    return empty[Math.floor(Math.random() * empty.length)];
  }

  function finish(result) {
    locked = true;
    result.line.forEach((i) => cells[i].classList.add("is-win"));
    if (result.player === "X") {
      score.X += 1;
      statusEl.textContent = "You won!";
    } else if (result.player === "O") {
      score.O += 1;
      statusEl.textContent = "Pi won!";
    } else {
      score.D += 1;
      statusEl.textContent = "Draw!";
    }
    render();
  }

  function reset() {
    board = Array(9).fill("");
    locked = false;
    cells.forEach((c) => c.classList.remove("is-win"));
    statusEl.textContent = "Your turn (X)";
    render();
  }

  cells.forEach((cell) => {
    cell.addEventListener("click", () => {
      const idx = Number(cell.dataset.index);
      if (locked || board[idx]) return;
      board[idx] = "X";
      const res = checkWinner(board);
      if (res) {
        finish(res);
        return;
      }
      locked = true;
      statusEl.textContent = "Pi thinking...";
      render();
      setTimeout(() => {
        const ai = pickAiMove();
        if (ai !== undefined) board[ai] = "O";
        const aiRes = checkWinner(board);
        if (aiRes) {
          finish(aiRes);
          return;
        }
        locked = false;
        statusEl.textContent = "Your turn (X)";
        render();
      }, 260);
    });
  });

  if (resetBtn) resetBtn.addEventListener("click", reset);
  render();
})();
