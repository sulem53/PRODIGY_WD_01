const nav = document.getElementById("nav");
const progress = document.getElementById("progress");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const links = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("section[id]");

// 1. Change nav style + progress bar on scroll
function onScroll() {
  const y = window.scrollY;
  nav.classList.toggle("scrolled", y > 60);

  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (y / max) * 100 + "%";
}
window.addEventListener("scroll", onScroll);
onScroll();

// 2. Highlight the link of the section currently on screen
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        links.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + entry.target.id
          );
        });
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((sec) => observer.observe(sec));

// 3. Mobile menu open / close
menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.classList.toggle("open", isOpen);
  menuBtn.setAttribute("aria-expanded", isOpen);
});

links.forEach((link) =>
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", false);
  })
);

// 4. Reserve form
document.getElementById("orderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const qty = document.getElementById("qty").value;
  document.getElementById("formMsg").textContent =
    `Reserved ${qty} kites for ${name}. Pick them up at the shop.`;
  e.target.reset();
});
