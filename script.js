const typingTarget = document.querySelector("#typing-text");
const phrases = [
  "modern websites",
  "responsive designs",
  "premium portfolios",
  "smooth user experiences",
];

let phraseIndex = 0;
let letterIndex = 0;
let isDeleting = false;

function runTypingAnimation() {
  if (!typingTarget) return;

  const currentPhrase = phrases[phraseIndex];
  typingTarget.textContent = currentPhrase.slice(0, letterIndex);

  if (!isDeleting && letterIndex < currentPhrase.length) {
    letterIndex += 1;
    setTimeout(runTypingAnimation, 75);
    return;
  }

  if (!isDeleting && letterIndex === currentPhrase.length) {
    isDeleting = true;
    setTimeout(runTypingAnimation, 1200);
    return;
  }

  if (isDeleting && letterIndex > 0) {
    letterIndex -= 1;
    setTimeout(runTypingAnimation, 38);
    return;
  }

  isDeleting = false;
  phraseIndex = (phraseIndex + 1) % phrases.length;
  setTimeout(runTypingAnimation, 260);
}

runTypingAnimation();

const header = document.querySelector(".site-header");

function updateHeaderState() {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 24);
}

updateHeaderState();
window.addEventListener("scroll", updateHeaderState, { passive: true });

const revealItems = document.querySelectorAll(
  ".hero-content, .intro-strip div, .split > div, .section-heading, .skill-card, .project-card, .timeline-item, .contact > div"
);

revealItems.forEach((item) => item.classList.add("reveal"));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.14 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

const activeLinkObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navLinks.forEach((link) => {
        link.classList.toggle(
          "is-active",
          link.getAttribute("href") === `#${entry.target.id}`
        );
      });
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

sections.forEach((section) => activeLinkObserver.observe(section));

const cursorGlow = document.querySelector(".cursor-glow");

if (cursorGlow) {
  window.addEventListener("pointermove", (event) => {
    cursorGlow.classList.add("is-visible");
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });

  window.addEventListener("pointerleave", () => {
    cursorGlow.classList.remove("is-visible");
  });
}

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", async (event) => {
    if (contactForm.dataset.netlify === "true") {
      formStatus.textContent = "Request send ho rahi hai...";
      return;
    }

    const formData = new FormData(contactForm);
    const name = formData.get("name").trim();
    const contact = formData.get("contact").trim();
    const project = formData.get("project").trim();
    const message = formData.get("message").trim();

    const requestText = `Name: ${name}
Contact: ${contact}
Project: ${project}
Message: ${message}`;

    try {
      await navigator.clipboard.writeText(requestText);
      formStatus.textContent =
        "Request copy ho gayi. Ab Instagram par message paste karke bhej sakte hain.";
    } catch (error) {
      formStatus.textContent =
        "Request ready hai. Kripya apni details Instagram par message karein.";
    }

    contactForm.reset();
  });
}
