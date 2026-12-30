/* ==========================================================================
   Projects Data
   Edit this single array to add projects, screenshots, or links.
   Leave `github`, `demo`, or `image` as "" to hide the button / show a
   placeholder screenshot.
   ========================================================================== */
const projects = [
  {
    title: "International Conference Website",
    description:
      "Team project in core PHP, built with help from Antigravity (AI coding tool).",
    role: "Team member",
    tags: ["Core PHP", "Antigravity"],
    status: "",
    image: "",
    github: "",
    demo: "https://icswhmh.com/"
  },
  {
    title: "Payment Gateway Website",
    description:
      "Payment gateway website built with core PHP and Razorpay integration.",
    role: "Backend",
    tags: ["Core PHP", "Razorpay"],
    status: "",
    image: "",
    github: "",
    demo: "https://rpay.rajagiri.edu/"
  },
  {
    title: "Movie Review Website",
    description:
      "Movie review website built with Django, SQLite and Bootstrap.",
    role: "Authentication, reviews and search",
    tags: ["Django", "SQLite", "Bootstrap"],
    status: "",
    image: "",
    github: "https://github.com/rharigowind/StarShip.git",
    demo: ""
  },
  {
    title: "Smart Parking Web App",
    description:
      "Web app built with Flask, HTML, CSS and JavaScript.",
    role: "Real-time slot map",
    tags: ["Flask", "HTML", "CSS", "JavaScript"],
    status: "",
    image: "",
    github: "",
    demo: ""
  },
  {
    title: "Secure Document Exchange",
    description:
      "Document exchange pipeline built with FastAPI.",
    role: "Sender side of the pipeline",
    tags: ["FastAPI"],
    status: "",
    image: "",
    github: "",
    demo: ""
  },
  {
    title: "Exam Question Paper Formatter",
    description:
      "Question paper formatting software built with Python.",
    role: "Backend",
    tags: ["Python"],
    status: "In Progress",
    image: "",
    github: "https://github.com/Geethika36-pro/QST_PAPER_ALIGNMENT_SOFTWARE.git",
    demo: ""
  }
];

/* ==========================================================================
   Inline Icons
   ========================================================================== */
const githubIconSvg = `
  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.03 11.03 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
`;

const externalIconSvg = `
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
`;

const imagePlaceholderSvg = `
  <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <polyline points="21 15 16 10 5 21" />
  </svg>
`;

/* ==========================================================================
   Render Projects
   ========================================================================== */
function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  grid.innerHTML = projects
    .map((project) => {
      const thumbHtml = project.image
        ? `<img src="${escapeAttr(project.image)}" alt="${escapeAttr(project.title)} screenshot" loading="lazy" />`
        : `<div class="thumb-placeholder">
            ${imagePlaceholderSvg}
            <span>Screenshot coming soon</span>
          </div>`;

      const statusHtml = project.status
        ? `<span class="status-badge">${escapeHtml(project.status)}</span>`
        : "";

      const tagsHtml = project.tags
        .map((tag) => `<li class="tag">${escapeHtml(tag)}</li>`)
        .join("");

      const demoBtn = project.demo
        ? `<a href="${escapeAttr(project.demo)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
            ${externalIconSvg}
            <span>Live Demo</span>
          </a>`
        : "";

      const githubBtn = project.github
        ? `<a href="${escapeAttr(project.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
            ${githubIconSvg}
            <span>GitHub</span>
          </a>`
        : "";

      const actionsHtml =
        demoBtn || githubBtn
          ? `<div class="project-actions">${demoBtn}${githubBtn}</div>`
          : "";

      return `
        <article class="project-card card reveal">
          <div class="project-thumb">${thumbHtml}</div>
          <div class="project-body">
            <div class="project-header">
              <h3 class="project-title">${escapeHtml(project.title)}</h3>
              ${statusHtml}
            </div>
            <p class="project-desc">${escapeHtml(project.description)}</p>
            <p class="project-role"><span>Role:</span>${escapeHtml(project.role)}</p>
            <ul class="tag-list">${tagsHtml}</ul>
            ${actionsHtml}
          </div>
        </article>
      `;
    })
    .join("");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeAttr(value) {
  return escapeHtml(value);
}

/* ==========================================================================
   Mobile Hamburger Menu
   ========================================================================== */
function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  if (!toggle || !navMenu) return;

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    navMenu.classList.remove("open");
  };

  toggle.addEventListener("click", () => {
    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isExpanded));
    navMenu.classList.toggle("open", !isExpanded);
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

/* ==========================================================================
   Active Nav Link on Scroll
   ========================================================================== */
function initActiveNav() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!sections.length || !navLinks.length) return;

  const updateActive = () => {
    const scrollPos = window.scrollY + 120;
    let currentId = "home";

    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", updateActive, { passive: true });
  updateActive();
}

/* ==========================================================================
   Fade-in on Scroll
   ========================================================================== */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   Contact Form (Formspree Placeholder Guard)
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    if (form.action.includes("YOUR_FORM_ID")) {
      event.preventDefault();
      status.textContent =
        "Please replace YOUR_FORM_ID in index.html with your Formspree form ID to enable submissions.";
    }
  });
}

/* ==========================================================================
   Init
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  initMobileMenu();
  initActiveNav();
  initScrollReveal();
  initContactForm();

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
