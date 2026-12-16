document.addEventListener("DOMContentLoaded", () => {
  /* 1. Dark / Light Theme Toggle */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (savedTheme) {
    htmlEl.setAttribute("data-theme", savedTheme);
  } else if (prefersDark) {
    htmlEl.setAttribute("data-theme", "dark");
  }

  themeToggleBtn.addEventListener("click", () => {
    const current = htmlEl.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });

  /* 2. Portrait Fallback Handler (shows clean monogram card if photo.jpg isn't placed yet) */
  const portraitImg = document.getElementById("portrait-img");
  const portraitFallback = document.getElementById("portrait-fallback");
  if (portraitImg && portraitFallback) {
    if (!portraitImg.complete || portraitImg.naturalWidth === 0) {
      portraitImg.classList.add("is-broken");
      portraitFallback.classList.add("show");
    }
    portraitImg.addEventListener("error", () => {
      portraitImg.classList.add("is-broken");
      portraitFallback.classList.add("show");
    });
    portraitImg.addEventListener("load", () => {
      if (portraitImg.naturalWidth > 0) {
        portraitImg.classList.remove("is-broken");
        portraitFallback.classList.remove("show");
      }
    });
  }

  /* 3. Live Mumbai (IST) Clock */
  const clockEl = document.getElementById("ist-clock");
  function updateClock() {
    if (!clockEl) return;
    try {
      const now = new Date();
      const timeStr = now.toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      });
      clockEl.textContent = `MUM · ${timeStr} IST`;
    } catch (e) {
      clockEl.textContent = "MUM · IST";
    }
  }
  updateClock();
  setInterval(updateClock, 30000);

  /* 4. Hero Alert Probe Simulator */
  const simBtn = document.getElementById("simulate-alert-btn");
  const simDot = document.getElementById("sim-dot");
  const logEl = document.getElementById("telemetry-log");
  let simRunning = false;

  if (simBtn && logEl) {
    simBtn.addEventListener("click", () => {
      if (simRunning) return;
      simRunning = true;
      simBtn.textContent = "Checking...";
      simDot.classList.add("alert-mode");
      logEl.innerHTML = `<span class="log-tag">[ALERT]</span> Anomaly caught on MS NOW endpoint → Email notification routed.`;

      setTimeout(() => {
        simDot.classList.remove("alert-mode");
        logEl.innerHTML = `<span class="log-tag">[RESOLVED]</span> Service healthy · Incident logged in unified alert hub.`;
        simBtn.textContent = "Test Alert Flow";
        simRunning = false;
      }, 2200);
    });
  }

  /* 5. Scroll Progress & Active Nav */
  const progressBar = document.getElementById("scroll-progress");
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = `${docHeight > 0 ? (scrollTop / docHeight) * 100 : 0}%`;

    let currentId = "";
    sections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - 140) currentId = sec.getAttribute("id");
    });
    navItems.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  }, { passive: true });

  /* 6. Scroll Reveal & Counter */
  const revealEls = document.querySelectorAll(".reveal");

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    if (isNaN(target) || el.dataset.animated) return;
    el.dataset.animated = "true";
    const duration = 1100;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        entry.target.querySelectorAll(".count-up").forEach(animateCounter);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealEls.forEach((el) => observer.observe(el));

  /* 7. Mobile Menu */
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  mobileMenuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  /* 8. DSA Patterns Explorer */
  const patternData = {
    arrays: { title: "Arrays & Hashing", complexity: "Time: O(n) | Space: O(n)", desc: "Leveraging std::unordered_map and frequency arrays to eliminate nested loops and achieve constant-time lookups." },
    sliding: { title: "Sliding Window", complexity: "Time: O(n) | Space: O(1) – O(k)", desc: "Maintaining dynamic or fixed-size subarrays with two boundary pointers to avoid redundant recomputation." },
    twopointers: { title: "Two Pointers", complexity: "Time: O(n) | Space: O(1)", desc: "Converging or fast/slow pointers on sorted arrays and sequences to solve pair-sum and partitioning problems in-place." },
    prefix: { title: "Prefix Sums", complexity: "Precompute: O(n) | Query: O(1)", desc: "Precomputing cumulative sums paired with hash maps to count target subarrays in linear time." },
    linkedlist: { title: "Linked Lists & Queues", complexity: "Time: O(n) | Space: O(1)", desc: "Pointer manipulation, dummy head nodes, cycle detection, and FIFO queue operations for linear data flows." },
    greedy: { title: "Greedy Algorithms", complexity: "Time: O(n log n) | Space: O(1)", desc: "Sorting intervals or candidates by optimal local criteria to guarantee globally optimal solutions." },
    dp: { title: "Dynamic Programming", complexity: "Time: O(n·m) | Space: O(n)", desc: "Breaking overlapping subproblems into state transitions using top-down memoization and bottom-up tabulation." }
  };

  const patternPills = document.querySelectorAll(".pattern-pill");
  const detailTitle = document.getElementById("detail-title");
  const detailComplexity = document.getElementById("detail-complexity");
  const detailDesc = document.getElementById("detail-desc");

  patternPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      patternPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      const info = patternData[pill.dataset.pattern];
      if (info) {
        detailTitle.textContent = info.title;
        detailComplexity.textContent = info.complexity;
        detailDesc.textContent = info.desc;
      }
    });
  });

  /* 9. Snippet Tabs */
  const miniTabs = document.querySelectorAll(".mini-tab");
  const snippetCodes = document.querySelectorAll(".snippet-code");
  miniTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      miniTabs.forEach((t) => t.classList.remove("active"));
      snippetCodes.forEach((s) => s.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(`snippet-${tab.dataset.snippet}`).classList.add("active");
    });
  });

  /* 10. Project Filter */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
      });
    });
  });

  /* 11. Click-to-Copy Toast */
  const toastEl = document.getElementById("toast");
  let toastTimeout;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  function attachCopyHandler(btnId, label) {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.addEventListener("click", async () => {
      const textToCopy = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(textToCopy);
        showToast(`${label} copied! ✨`);
      } catch (err) {
        const tempInput = document.createElement("input");
        tempInput.value = textToCopy;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
        showToast(`${label} copied! ✨`);
      }
    });
  }

  attachCopyHandler("copy-email-btn", "Email");
  attachCopyHandler("copy-phone-btn", "Phone number");

  /* ========================================================================
     12. CUTE PEEKING ("JHANKNA") BOT EYE-TRACKING, BLINKING & PEEK-A-BOO
     ======================================================================== */
  const peekingBot = document.getElementById("peeking-bot");
  const botEyes = document.getElementById("bot-eyes");
  const botBlink = document.getElementById("bot-blink");
  const botBubble = document.getElementById("bot-bubble");

  if (peekingBot && botEyes) {
    // Show welcome bubble briefly after peeking in on load
    setTimeout(() => {
      peekingBot.classList.add("show-bubble");
      setTimeout(() => peekingBot.classList.remove("show-bubble"), 3200);
    }, 1450);

    // Subtle cursor-following eyes (like GitHub's login mascot)
    window.addEventListener("mousemove", (e) => {
      const rect = peekingBot.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = Math.max(-3.2, Math.min(3.2, (e.clientX - centerX) / 95));
      const dy = Math.max(-2.2, Math.min(2.2, (e.clientY - centerY) / 95));
      botEyes.setAttribute("transform", `translate(${dx.toFixed(2)}, ${dy.toFixed(2)})`);
    }, { passive: true });

    // Natural periodic cute blink
    setInterval(() => {
      if (!botBlink) return;
      botEyes.setAttribute("opacity", "0");
      botBlink.setAttribute("opacity", "1");
      setTimeout(() => {
        botEyes.setAttribute("opacity", "1");
        botBlink.setAttribute("opacity", "0");
      }, 170);
    }, 3800);

    // Playful duck-and-peek interaction on click
    const botLines = [
      "Peeking in! All systems green ✨",
      "250+ LeetCode solved in C++ ⚡",
      "Watching CNBC & MS NOW uptime 👀",
      "Hi! Click Contact to say hello 💌"
    ];
    let lineIdx = 0;

    function triggerPeek() {
      peekingBot.classList.add("ducking");
      setTimeout(() => {
        lineIdx = (lineIdx + 1) % botLines.length;
        if (botBubble) botBubble.textContent = botLines[lineIdx];
        peekingBot.classList.remove("ducking");
        peekingBot.classList.add("show-bubble");
        setTimeout(() => peekingBot.classList.remove("show-bubble"), 2600);
      }, 260);
    }

    peekingBot.addEventListener("click", triggerPeek);
    peekingBot.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerPeek();
      }
    });
  }

});
