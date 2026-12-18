/* ==========================================================================
   Bento Studio Renderer, Live 3D Wireframe Mesh, 3D Card Tilt & Interactions
   ========================================================================== */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA || {};

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function applyBindings() {
    if (data.pageTitle && !document.body.classList.contains("project-detail-body")) {
      document.title = data.pageTitle;
    }

    document.querySelectorAll("[data-bind]").forEach((node) => {
      const key = node.getAttribute("data-bind");
      if (data[key] !== undefined && data[key] !== "") {
        node.textContent = data[key];
      }
    });

    const portrait = document.getElementById("hero-portrait-img");
    if (portrait && data.portraitImage) {
      portrait.src = data.portraitImage;
      portrait.alt = data.portraitAlt || "Portrait photo";
    }

    const visionHeading = document.getElementById("vision-heading");
    if (visionHeading && data.visionHeading) visionHeading.textContent = data.visionHeading;

    const visionSub = document.getElementById("vision-subcopy");
    if (visionSub && data.visionSubcopy) visionSub.textContent = data.visionSubcopy;
  }

  function renderAbout() {
    const headline = document.getElementById("about-headline");
    if (headline && Array.isArray(data.aboutHeadlineParts)) {
      headline.textContent = "";
      data.aboutHeadlineParts.forEach((part) => {
        if (part.accent) {
          headline.appendChild(el("span", "about-accent", part.text));
        } else {
          headline.appendChild(document.createTextNode(part.text));
        }
      });
    }

    const container = document.getElementById("about-paragraphs");
    if (container && Array.isArray(data.aboutParagraphs)) {
      container.textContent = "";
      data.aboutParagraphs.forEach((para, idx) => {
        const isLast = idx === data.aboutParagraphs.length - 1;
        container.appendChild(el("p", isLast ? "about-closing" : "", para));
      });
    }
  }

  function renderServices() {
    const grid = document.getElementById("services-list");
    if (!grid || !Array.isArray(data.services)) return;
    grid.textContent = "";

    data.services.forEach((item) => {
      const card = el("article", "bento-tile tilt-card service-bento-card");
      card.appendChild(el("div", "tile-glow"));

      const top = el("div", "service-card-top");
      top.appendChild(el("span", "service-num", item.num));
      top.appendChild(el("span", "service-arrow-pill", "→"));
      card.appendChild(top);

      card.appendChild(el("h3", "service-title", item.title));
      card.appendChild(el("p", "service-desc", item.description));

      grid.appendChild(card);
    });
  }

  function renderStats() {
    const grid = document.getElementById("vision-stats");
    if (!grid || !Array.isArray(data.stats)) return;
    grid.textContent = "";

    data.stats.forEach((stat) => {
      const item = el("div", "stat-item");
      const val = el("span", "stat-num", `${stat.value}${stat.suffix || ""}`);
      val.dataset.target = String(stat.value);
      val.dataset.suffix = stat.suffix || "";
      item.appendChild(val);
      item.appendChild(el("span", "stat-label", stat.label));
      grid.appendChild(item);
    });
  }

  function renderExperience() {
    const grid = document.getElementById("experience-list");
    if (!grid || !Array.isArray(data.experience)) return;
    grid.textContent = "";

    data.experience.forEach((item) => {
      const card = el("article", "bento-tile tilt-card experience-glass-card");
      card.appendChild(el("div", "tile-glow"));

      const head = el("div", "exp-card-head");
      head.appendChild(el("span", "exp-years", item.period));
      if (item.company) {
        head.appendChild(el("span", "exp-company", item.company));
      }
      card.appendChild(head);

      card.appendChild(el("h3", "exp-role", item.role));

      const ul = el("ul", "exp-skills-list");
      (item.skills || []).forEach((skill) => {
        ul.appendChild(el("li", "skill-tag", skill));
      });
      card.appendChild(ul);

      grid.appendChild(card);
    });
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid || !Array.isArray(data.projects)) return;
    grid.textContent = "";

    grid.classList.toggle("is-single", data.projects.length <= 1);

    data.projects.forEach((project) => {
      const card = el("article", "bento-tile tilt-card project-card");
      card.dataset.cursorHover = "true";
      card.appendChild(el("div", "tile-glow"));

      const imgWrap = el("a", "project-image-wrapper");
      imgWrap.href = `project.html?project=${encodeURIComponent(project.slug)}`;

      const img = el("img", "project-image");
      img.src = project.image;
      img.alt = `${project.title} preview`;
      img.loading = "lazy";
      imgWrap.appendChild(img);

      const isLive = (project.status || "").toLowerCase() === "live";
      imgWrap.appendChild(
        el("span", `project-status ${isLive ? "is-live" : "is-code"}`, project.status || "Code")
      );
      card.appendChild(imgWrap);

      const meta = el("div", "project-meta");
      const metaTop = el("div", "project-meta-top");

      const titleLink = el("a");
      titleLink.href = `project.html?project=${encodeURIComponent(project.slug)}`;
      titleLink.appendChild(el("h3", "project-title", project.title));
      metaTop.appendChild(titleLink);

      const links = el("div", "project-links");
      if (project.liveUrl) {
        const liveA = el("a", "project-link", "Live ↗");
        liveA.href = project.liveUrl;
        liveA.target = "_blank";
        liveA.rel = "noopener noreferrer";
        links.appendChild(liveA);
      }
      if (project.codeUrl) {
        const codeA = el("a", "project-link secondary", "Code ↗");
        codeA.href = project.codeUrl;
        codeA.target = "_blank";
        codeA.rel = "noopener noreferrer";
        links.appendChild(codeA);
      }
      metaTop.appendChild(links);
      meta.appendChild(metaTop);

      meta.appendChild(el("p", "project-blurb", project.summary));

      const tags = el("div", "project-tags");
      (project.tags || []).forEach((t) => tags.appendChild(el("span", "project-tag", t)));
      meta.appendChild(tags);

      card.appendChild(meta);
      grid.appendChild(card);
    });
  }

  function createSocialSvg(label) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", "18");
    svg.setAttribute("height", "18");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.8");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    const lower = (label || "").toLowerCase();
    const path = document.createElementNS(svgNS, "path");

    if (lower.includes("github")) {
      path.setAttribute(
        "d",
        "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
      );
      svg.appendChild(path);
    } else if (lower.includes("email") || lower.includes("mail")) {
      const rect = document.createElementNS(svgNS, "rect");
      rect.setAttribute("x", "2");
      rect.setAttribute("y", "4");
      rect.setAttribute("width", "20");
      rect.setAttribute("height", "16");
      rect.setAttribute("rx", "2");
      svg.appendChild(rect);
      path.setAttribute("d", "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7");
      svg.appendChild(path);
    } else if (lower.includes("call") || lower.includes("phone")) {
      path.setAttribute(
        "d",
        "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
      );
      svg.appendChild(path);
    } else {
      path.setAttribute("d", "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3");
      svg.appendChild(path);
    }

    return svg;
  }

  function renderFooterSocials() {
    const wrap = document.getElementById("footer-socials");
    if (!wrap || !Array.isArray(data.socials)) return;
    wrap.textContent = "";

    data.socials.forEach((item) => {
      const a = el("a");
      a.href = item.url;
      a.setAttribute("aria-label", item.label);
      a.title = item.label;
      if (!item.url.startsWith("mailto:") && !item.url.startsWith("tel:")) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      a.appendChild(createSocialSvg(item.label));
      wrap.appendChild(a);
    });
  }

  function initHeaderScroll() {
    const header = document.getElementById("site-header");
    if (!header || document.body.classList.contains("project-detail-body")) return;

    function onScroll() {
      if (window.innerWidth <= 768) {
        header.classList.remove("scrolled");
        return;
      }
      header.classList.toggle("scrolled", window.scrollY > window.innerHeight * 0.7);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
  }

  function initMobileDrawer() {
    const toggle = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;
    const closeBtn = drawer.querySelector(".mobile-drawer-close");

    function setOpen(open) {
      drawer.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    }

    toggle.addEventListener("click", () => setOpen(!drawer.classList.contains("open")));
    if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));
    drawer.querySelectorAll("a, button.mobile-nav-link").forEach((n) => {
      n.addEventListener("click", () => setOpen(false));
    });
  }

  function initContactModal() {
    const overlay = document.getElementById("contact-form-modal-overlay");
    const closeBtn = document.getElementById("close-contact-modal");
    const form = document.getElementById("contact-form");
    const statusEl = document.getElementById("contact-form-status");
    const submitBtn = document.getElementById("contact-submit-btn");
    if (!overlay) return;

    function openModal() {
      overlay.classList.add("open");
      overlay.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      const nameInput = document.getElementById("contact-name");
      if (nameInput) setTimeout(() => nameInput.focus(), 60);
    }

    function closeModal() {
      overlay.classList.remove("open");
      overlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    document.querySelectorAll(".js-open-contact").forEach((b) => b.addEventListener("click", openModal));
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && overlay.classList.contains("open")) closeModal();
    });

    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }

        const formData = new FormData(form);
        const name = formData.get("name");
        const email = formData.get("email");
        const subject = formData.get("subject");
        const message = formData.get("message");

        if (!data.web3formsAccessKey) {
          const targetEmail = data.contactEmail || "tarunkumar06102005@gmail.com";
          const mailSubject = encodeURIComponent(`[Portfolio] ${subject}`);
          const mailBody = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
          window.location.href = `mailto:${targetEmail}?subject=${mailSubject}&body=${mailBody}`;
          if (statusEl) statusEl.textContent = "Opening your email app...";
          return;
        }

        try {
          if (submitBtn) submitBtn.disabled = true;
          if (statusEl) statusEl.textContent = "Sending...";
          formData.append("access_key", data.web3formsAccessKey);

          const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
          });
          const json = await res.json();
          if (json.success) {
            if (statusEl) statusEl.textContent = "Message sent! Thanks for reaching out.";
            form.reset();
          } else {
            if (statusEl) statusEl.textContent = json.message || "Could not send. Try emailing directly.";
          }
        } catch (err) {
          if (statusEl) statusEl.textContent = "Network error. Please email directly.";
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      });
    }
  }

  function initHeroParticles() {
    const canvas = document.getElementById("hero-particles-canvas");
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const pts = [];

    function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    }

    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 38; i++) {
      pts.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.36,
        vy: (Math.random() - 0.5) * 0.36
      });
    }

    function loop() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? "rgba(250, 204, 21, 0.58)" : "rgba(249, 115, 22, 0.52)";
        ctx.fill();

        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = "rgba(253, 224, 71, 0.11)";
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(loop);
    }

    requestAnimationFrame(loop);
  }

  // Real-time rotating 3D geometric octahedron/cube mesh behind the portrait
  function init3DGraphicMesh() {
    const canvas = document.getElementById("hero-3d-mesh");
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    // 3D vertices of an icosahedron-inspired crystal + outer cube
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ];
    const edges = [
      [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
      [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
      [3, 9], [3, 4], [3, 2], [3, 6], [3, 8],
      [4, 9], [2, 4], [6, 2], [8, 6], [9, 8],
      [4, 5], [2, 11], [6, 10], [8, 7], [9, 1],
      [4, 11], [2, 10], [6, 7], [8, 1], [9, 5]
    ];

    let ax = 0.4;
    let ay = 0.2;
    let mouseOffsetX = 0;
    let mouseOffsetY = 0;

    const hero = document.getElementById("hero");
    if (hero && window.matchMedia("(pointer: fine)").matches) {
      hero.addEventListener("mousemove", (e) => {
        const rect = hero.getBoundingClientRect();
        mouseOffsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.6;
        mouseOffsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.6;
      });
    }

    function project(v, rx, ry, scale) {
      const x1 = v[0] * Math.cos(ry) - v[2] * Math.sin(ry);
      const z1 = v[0] * Math.sin(ry) + v[2] * Math.cos(ry);
      const y2 = v[1] * Math.cos(rx) - z1 * Math.sin(rx);
      const z2 = v[1] * Math.sin(rx) + z1 * Math.cos(rx);
      const fov = 5.2;
      const factor = fov / (fov + z2);
      return {
        x: w * 0.56 + x1 * scale * factor,
        y: h * 0.44 + y2 * scale * factor,
        z: z2
      };
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      ax += 0.0045;
      ay += 0.007;

      const scale = Math.min(w, h) * 0.22;
      const projected = rawVerts.map((v) => project(v, ax + mouseOffsetY, ay + mouseOffsetX, scale));

      edges.forEach(([a, b], idx) => {
        const p1 = projected[a];
        const p2 = projected[b];
        const alpha = Math.max(0.08, Math.min(0.45, 0.28 - (p1.z + p2.z) * 0.06));
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle =
          idx % 2 === 0
            ? `rgba(250, 204, 21, ${alpha})`
            : `rgba(249, 115, 22, ${alpha})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      });

      projected.forEach((p, idx) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = idx % 2 === 0 ? "rgba(253, 224, 71, 0.8)" : "rgba(251, 146, 60, 0.8)";
        ctx.fill();
      });

      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  function initCustomCursor() {
    const cursor = document.getElementById("custom-cursor-follower");
    if (!cursor || !window.matchMedia("(pointer: fine)").matches) return;

    let mx = -100;
    let my = -100;
    let cx = -100;
    let cy = -100;

    document.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursor.classList.toggle("is-card-hover", Boolean(e.target.closest("[data-cursor-hover]")));
    });

    function tick() {
      cx += (mx - cx) * 0.22;
      cy += (my - cy) * 0.22;
      cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  function initHeroParallax() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const hero = document.getElementById("hero");
    const portrait = document.querySelector(".hero-portrait-wrapper");
    const frame = document.querySelector(".hero-cyber-frame");
    const glow = document.querySelector(".hero-portrait-glow");
    const greeting = document.querySelector(".hero-bg-text");
    if (!hero || (!portrait && !greeting)) return;

    let targetNx = 0;
    let targetNy = 0;
    let curNx = 0;
    let curNy = 0;
    let phase = 0;

    if (window.matchMedia("(pointer: fine)").matches) {
      hero.addEventListener("mousemove", (e) => {
        if (window.innerWidth <= 680) return;
        const rect = hero.getBoundingClientRect();
        targetNx = (e.clientX - rect.left) / rect.width - 0.5;
        targetNy = (e.clientY - rect.top) / rect.height - 0.5;
      });

      hero.addEventListener("mouseleave", () => {
        targetNx = 0;
        targetNy = 0;
      });
    }

    function animate3D() {
      phase += 0.02;
      curNx += (targetNx - curNx) * 0.08;
      curNy += (targetNy - curNy) * 0.08;

      const floatY = Math.sin(phase) * 5;
      const floatRotY = Math.cos(phase * 0.7) * 2.2;

      if (portrait && window.innerWidth > 680) {
        const rotY = curNx * 18 + floatRotY;
        const rotX = curNy * -12;
        const tx = curNx * 22;
        const ty = curNy * 14 + floatY;
        portrait.style.transform = `perspective(1100px) translate3d(${tx}px, ${ty}px, 32px) rotateY(${rotY}deg) rotateX(${rotX}deg)`;
      } else if (portrait) {
        portrait.style.transform = "";
      }

      if (frame && window.innerWidth > 680) {
        frame.style.transform = `perspective(1000px) translate3d(${curNx * -14}px, ${curNy * -10}px, 0) rotateY(${-8 + curNx * 10}deg) rotateX(${3 - curNy * 8}deg)`;
      }

      if (glow && window.innerWidth > 680) {
        glow.style.transform = `translate3d(${curNx * -28}px, ${curNy * -20}px, 0)`;
      }

      if (greeting && window.innerWidth > 680) {
        greeting.style.transform = `translate3d(${curNx * -22}px, ${curNy * -14}px, 0)`;
      }

      requestAnimationFrame(animate3D);
    }

    requestAnimationFrame(animate3D);
  }

  function init3DCards() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * 9;
        const ry = (px - 0.5) * 9;
        card.style.setProperty("--mx", `${px * 100}%`);
        card.style.setProperty("--my", `${py * 100}%`);
        card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  function initAnimations() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof window.gsap === "undefined") return;
    const gsap = window.gsap;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

    gsap.from(".hero-large-text, .hero-specialization, .opportunity-badge, .hero-cta-row", {
      y: 24,
      opacity: 0,
      duration: 0.85,
      stagger: 0.08,
      ease: "power3.out"
    });

    document.querySelectorAll(".stat-num").forEach((node) => {
      const target = Number(node.dataset.target || 0);
      const suffix = node.dataset.suffix || "";
      const counter = { val: 0 };
      gsap.to(counter, {
        val: target,
        duration: 1.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: node,
          start: "top 88%",
          once: true
        },
        onUpdate: () => {
          node.textContent = `${Math.round(counter.val)}${suffix}`;
        }
      });
    });
  }

  async function initProjectDetailPage() {
    if (!document.body.classList.contains("project-detail-body")) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get("project");
    const projects = Array.isArray(data.projects) ? data.projects : [];
    const project = projects.find((p) => p.slug === slug) || projects[0];
    if (!project) return;

    document.title = `${project.title} — ${data.brandName || "Portfolio"}`;

    const statusEl = document.getElementById("pd-status");
    const titleEl = document.getElementById("pd-title");
    const summaryEl = document.getElementById("pd-summary");
    const tagsEl = document.getElementById("pd-tags");
    const linksEl = document.getElementById("pd-links");
    const imgEl = document.getElementById("pd-image");
    const readmeEl = document.getElementById("pd-readme");

    if (statusEl) {
      const isLive = (project.status || "").toLowerCase() === "live";
      statusEl.className = `project-status ${isLive ? "is-live" : "is-code"}`;
      statusEl.textContent = project.status || "PROJECT";
    }
    if (titleEl) titleEl.textContent = project.title;
    if (summaryEl) summaryEl.textContent = project.summary;
    if (imgEl && project.image) {
      imgEl.src = project.image;
      imgEl.alt = `${project.title} screenshot`;
    }

    if (tagsEl) {
      tagsEl.textContent = "";
      (project.tags || []).forEach((t) => tagsEl.appendChild(el("span", "project-tag", t)));
    }

    if (linksEl) {
      linksEl.textContent = "";
      if (project.liveUrl) {
        const a = el("a", "btn-pill primary-cyber", "Visit Live Site ↗");
        a.href = project.liveUrl;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        linksEl.appendChild(a);
      }
      if (project.codeUrl) {
        const a = el("a", "btn-pill outline-cyan", "View Code ↗");
        a.href = project.codeUrl;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        linksEl.appendChild(a);
      }
    }

    if (readmeEl) {
      if (project.githubRepo) {
        readmeEl.textContent = "Loading README from GitHub...";
        try {
          const res = await fetch(`https://raw.githubusercontent.com/${project.githubRepo}/main/README.md`);
          if (res.ok) {
            readmeEl.textContent = await res.text();
            return;
          }
        } catch (err) {
          // Fallback to local details
        }
      }
      readmeEl.textContent = project.details || project.summary;
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyBindings();
    initHeaderScroll();
    initMobileDrawer();
    initContactModal();

    if (document.body.classList.contains("project-detail-body")) {
      initProjectDetailPage();
      return;
    }

    renderAbout();
    renderServices();
    renderStats();
    renderExperience();
    renderProjects();
    renderFooterSocials();
    initHeroParticles();
    init3DGraphicMesh();
    initCustomCursor();
    initHeroParallax();
    init3DCards();
    initAnimations();
  });
})();
