/* ===== THEME TOGGLE ===== */
const themeBtn = document.getElementById("themeToggle");
const body = document.body;

themeBtn.addEventListener("click", () => {
  body.classList.toggle("dark");
  themeBtn.textContent = body.classList.contains("dark") ? "☀️" : "🌙";
});

/* ===== MOBILE MENU ===== */
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
  menuBtn.classList.toggle("open");
});

document.querySelectorAll(".mobile-menu a").forEach(link => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    menuBtn.classList.remove("open");
  });
});

/* ===== SCROLL PROGRESS ===== */
const progressBar = document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {
  const h = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (window.scrollY / h) * 100 + "%";
});

/* ===== CURSOR GLOW ===== */
const glow = document.querySelector(".cursor-glow");

window.addEventListener("mousemove", e => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

/* ===== FLOATING NAVBAR ===== */
let lastScroll = 0;
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  const current = window.scrollY;
  navbar.classList.toggle("scrolled", current > 20);
  navbar.classList.toggle("hide", current > lastScroll && current > 120);
  lastScroll = current;
});

/* ===== ACTIVE NAV LINK ===== */
window.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(".section");

  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.15 }
  );

  sections.forEach(section => revealObserver.observe(section));
});

const navLinks = document.querySelectorAll(".nav a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 150) {
      current = sec.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${current}`
    );
  });
});

/* ===== MAGNETIC BUTTONS ===== */
document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("mousemove", e => {
    const r = btn.getBoundingClientRect();
    btn.style.transform =
      `translate(${(e.clientX - r.left - r.width/2) * 0.25}px,
                 ${(e.clientY - r.top - r.height/2) * 0.25}px)`;
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translate(0,0)";
  });
});
/* ===== PROFILE IMAGE CLICK PREVIEW ===== */

const profilePic = document.querySelector(".logo");
const profileModal = document.getElementById("profileModal");

profilePic.addEventListener("click", () => {
  profileModal.classList.add("open");
});

profileModal.addEventListener("click", () => {
  profileModal.classList.remove("open");
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    profileModal.classList.remove("open");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const profilePic = document.querySelector(".logo");
  const profileModal = document.getElementById("profileModal");

  if (!profilePic || !profileModal) {
    console.error("Profile modal elements not found");
    return;
  }

  profilePic.addEventListener("click", () => {
    profileModal.classList.add("open");
  });

  profileModal.addEventListener("click", () => {
    profileModal.classList.remove("open");
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      profileModal.classList.remove("open");
    }
  });
});
/* ===== PROJECT MODAL ===== */
const modal = document.getElementById("projectModal");
const closeProject = document.getElementById("closeProject");

const titleEl = document.getElementById("projectTitle");
const descEl = document.getElementById("projectDesc");
const techEl = document.getElementById("projectTech");
const liveEl = document.getElementById("projectLive");
const gitEl = document.getElementById("projectGit");

document.querySelectorAll(".project").forEach(card => {
  card.addEventListener("click", () => {
    titleEl.textContent = card.dataset.title;
    descEl.textContent = card.dataset.desc;
    techEl.textContent = card.dataset.tech;
    liveEl.href = card.dataset.live;
    gitEl.href = card.dataset.git;

    modal.classList.add("open");
  });
});

closeProject.addEventListener("click", () => {
  modal.classList.remove("open");
});

modal.addEventListener("click", e => {
  if (e.target === modal) modal.classList.remove("open");
});
