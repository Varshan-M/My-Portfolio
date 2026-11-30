document.addEventListener("DOMContentLoaded", () => {
  // 1. Multiverse Loader
  const loader = document.querySelector(".sv-loader");
  if (loader) {
    setTimeout(() => loader.classList.add("done"), 650);
    loader.addEventListener("click", () => loader.classList.add("done"));
  }

  // 2. Mobile Nav Toggle
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (toggle && navLinks) {
    toggle.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // 3. Crosshair Cursor & THWIP Click Burst
  const cursor = document.querySelector(".cursor");
  if (cursor && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("mousemove", (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    });
  }

  const sfxWords = ["THWIP!", "SHIP IT!", "DEPLOY!", "ZAP!", "BOOM!"];
  document.addEventListener("click", (e) => {
    if (e.target.closest("input, textarea, select")) return;
    const el = document.createElement("span");
    el.className = "thwip";
    el.textContent = sfxWords[Math.floor(Math.random() * sfxWords.length)];
    el.style.left = `${e.clientX}px`;
    el.style.top = `${e.clientY}px`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 650);
  });

  // 4. Render Universe Cards on index.html
  const grid = document.getElementById("universe-grid");
  if (grid && Array.isArray(window.PORTFOLIO_PROJECTS)) {
    grid.innerHTML = window.PORTFOLIO_PROJECTS.map(
      (p) => `
      <a class="uni" href="project.html?id=${p.id}">
        <div class="uni-ht halftone"></div>
        <div class="uni-top">
          <span class="uni-earth">${p.earth}</span>
          <span class="uni-num">${p.id}</span>
        </div>
        <div class="uni-body">
          <div class="uni-cat">${p.category}</div>
          <h3 class="uni-title">${p.title}</h3>
          <p class="uni-desc">${p.short}</p>
          <div class="uni-tags">
            ${p.stack.slice(0, 4).map((t) => `<span class="uni-tag">${t}</span>`).join("")}
          </div>
        </div>
        <div class="uni-foot">
          <span>${p.event}</span>
          <span>ENTER UNIVERSE →</span>
        </div>
      </a>
    `
    ).join("");
  }

  // 5. Render Project Detail on project.html
  const detail = document.getElementById("project-detail");
  if (detail && Array.isArray(window.PORTFOLIO_PROJECTS)) {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || "01";
    const idx = window.PORTFOLIO_PROJECTS.findIndex((p) => p.id === id);
    const project = window.PORTFOLIO_PROJECTS[idx >= 0 ? idx : 0];
    const nextProject = window.PORTFOLIO_PROJECTS[(idx + 1) % window.PORTFOLIO_PROJECTS.length];

    document.title = `${project.title} · ${project.earth} | Varshan M`;

    detail.innerHTML = `
      <div class="eyebrow">${project.earth} · ${project.category} · ${project.event}</div>
      <h1 class="h2-big misprint" data-text="${project.title}">${project.title}</h1>
      <p style="color: var(--cyan); font-family: var(--mono); font-size: 13px; margin: 10px 0 26px;">${project.subtitle}</p>
      <div class="proj-box">
        <p style="font-size: 16px; margin-top: 0;">${project.short}</p>
        <div class="uni-tags" style="margin: 16px 0 22px;">
          ${project.stack.map((t) => `<span class="uni-tag">${t}</span>`).join("")}
        </div>
        <div class="eyebrow" style="margin-top: 18px;">ARCHITECTURE &amp; KEY HIGHLIGHTS</div>
        <ul class="proj-bullets">
          ${project.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
        <div class="hero-ctas" style="margin-top: 28px;">
          <a class="btn" href="${project.github}" target="_blank" rel="noopener noreferrer">VIEW ON GITHUB →</a>
          <a class="btn btn-outline" href="project.html?id=${nextProject.id}">NEXT: ${nextProject.title} →</a>
          <a class="btn btn-outline" href="index.html#multiverse">ALL UNIVERSES</a>
        </div>
      </div>
    `;
  }

  // 6. Contact Form Handler
  const form = document.getElementById("signal-form");
  const statusEl = document.getElementById("form-status");
  if (form && statusEl) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("f-name").value.trim();
      const email = document.getElementById("f-email").value.trim();
      const scope = document.getElementById("f-scope").value;
      const msg = document.getElementById("f-msg").value.trim();
      const tracks = Array.from(form.querySelectorAll('input[name="track"]:checked')).map((c) => c.value);

      const subject = encodeURIComponent(`[Portfolio Signal] ${tracks.join(", ") || "Project Inquiry"} — ${name}`);
      const body = encodeURIComponent(
        `Hi Varshan,\n\nName: ${name}\nEmail: ${email}\nFocus: ${tracks.join(", ") || "General"}\nScope: ${scope}\n\nBrief:\n${msg}`
      );

      statusEl.textContent = "SPIDER-SIGNAL LOCKED! Opening your mail client to varshanmurali2006@gmail.com...";
      window.location.href = `mailto:varshanmurali2006@gmail.com?subject=${subject}&body=${body}`;
    });
  }
});
