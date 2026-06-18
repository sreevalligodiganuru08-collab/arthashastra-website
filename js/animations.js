// ===============================
// GSAP SETUP
// ===============================

gsap.registerPlugin(ScrollTrigger);

const isMobile = window.innerWidth <= 768;

// ===============================
// HERO ANIMATION (HOME PAGE)
// ===============================

if (document.querySelector(".hero")) {

  const heroTl = gsap.timeline();

  heroTl
    .from(".navbar", {
      y: -80,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out"
    })
    .from(".section-tag", {
      y: 30,
      opacity: 0,
      duration: 0.6
    }, "-=0.3")
    .from(".hero-content h1", {
      y: 80,
      opacity: 0,
      duration: 1,
      ease: "power4.out"
    }, "-=0.2")
    .from(".hero-content p", {
      y: 30,
      opacity: 0,
      duration: 0.8
    }, "-=0.4")
    .from(".hero-buttons", {
      y: 20,
      opacity: 0,
      duration: 0.8
    }, "-=0.4")
    .from(".hero-stats-card", {
      x: isMobile ? 0 : 80,
      opacity: 0,
      duration: 1
    }, "-=0.6");

  if (!isMobile) {
    gsap.to(".hero-stats-card", {
      y: -12,
      repeat: -1,
      yoyo: true,
      duration: 3,
      ease: "sine.inOut"
    });
  }
}

// ===============================
// GLOBAL REVEALS
// ===============================

gsap.utils.toArray(".reveal").forEach(section => {

  gsap.from(section, {
    y: 60,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: section,
      start: "top 85%"
    }
  });

});

// ===============================
// SECTION HEADINGS
// ===============================

gsap.utils.toArray(".section-header h2").forEach(title => {

  gsap.from(title, {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: {
      trigger: title,
      start: "top 90%"
    }
  });

});

// ===============================
// SERVICE CARDS
// ===============================

if (document.querySelector(".services-grid")) {

  gsap.from(".services-grid .service-card", {
    y: 60,
    opacity: 0,
    stagger: 0.12,
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".services-grid",
      start: "top 80%"
    }
  });

}

// ===============================
// INDUSTRY GRID
// ===============================

if (document.querySelector(".industry-grid")) {

  gsap.from(".industry-grid div", {
    y: 40,
    scale: 0.95,
    opacity: 0,
    stagger: 0.1,
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".industry-grid",
      start: "top 85%"
    }
  });

}

// ===============================
// PROCESS CARDS
// ===============================

if (document.querySelector(".process-grid")) {

  gsap.from(".process-card", {
    y: 60,
    opacity: 0,
    stagger: 0.15,
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".process-grid",
      start: "top 85%"
    }
  });

}

// ===============================
// FOUNDERS
// ===============================

if (document.querySelector(".founders-grid")) {

  gsap.from(".founder-card", {
    y: 60,
    opacity: 0,
    stagger: 0.2,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".founders-grid",
      start: "top 85%"
    }
  });

}

// ===============================
// ABOUT HERO
// ===============================

if (document.querySelector(".about-hero")) {

  const aboutTl = gsap.timeline();

  aboutTl
    .from(".about-hero .section-tag", {
      y: 20,
      opacity: 0,
      duration: 0.6
    })
    .from(".about-hero h1", {
      y: 60,
      opacity: 0,
      duration: 1,
      ease: "power4.out"
    }, "-=0.2")
    .from(".about-hero p", {
      y: 30,
      opacity: 0,
      duration: 0.8
    }, "-=0.5");

}

// ===============================
// ABOUT IMAGE CARD
// ===============================

if (document.querySelector(".about-image-card")) {

  gsap.from(".about-image-card", {
    x: 80,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".about-image-card",
      start: "top 85%"
    }
  });

}

// ===============================
// VALUES DECK
// ===============================

if (document.querySelector(".values-deck")) {

  const cards = document.querySelectorAll(
    ".values-deck .service-card"
  );

  gsap.from(cards, {
    y: 80,
    opacity: 0,
    duration: 1,
    stagger: 0.12,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".values-deck",
      start: "top 80%"
    }
  });

  if (!isMobile) {

    cards.forEach(card => {

      card.addEventListener("mouseenter", () => {

        gsap.to(card, {
          y: -25,
          scale: 1.05,
          duration: 0.3,
          ease: "power3.out"
        });

      });

      card.addEventListener("mouseleave", () => {

        gsap.to(card, {
          y: 0,
          scale: 1,
          duration: 0.3,
          ease: "power3.out"
        });

      });

    });

  }
}

// ===============================
// QUOTE CARD
// ===============================

if (document.querySelector(".quote-card")) {

  gsap.from(".quote-card", {
    scale: 0.9,
    opacity: 0,
    duration: 1,
    ease: "back.out(1.5)",
    scrollTrigger: {
      trigger: ".quote-card",
      start: "top 85%"
    }
  });

}

// ===============================
// CTA
// ===============================

if (document.querySelector(".cta-section")) {

  gsap.from(".cta-section", {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".cta-section",
      start: "top 85%",
      once: true
    }
  });

}

// ===============================
// COUNTERS
// ===============================

gsap.utils.toArray(".counter").forEach(counter => {

  const target = parseInt(
    counter.dataset.target || 0
  );

  ScrollTrigger.create({

    trigger: counter,
    start: "top 90%",
    once: true,

    onEnter: () => {

      const obj = { value: 0 };

      gsap.to(obj, {

        value: target,
        duration: 2,
        ease: "power2.out",

        onUpdate: () => {
          counter.textContent =
            Math.floor(obj.value).toLocaleString();
        },

        onComplete: () => {
          counter.textContent =
            target.toLocaleString();
        }

      });

    }

  });

});

// ===============================
// 3D CARDS
// ===============================

if (!isMobile) {

  document.querySelectorAll(".card-3d")
  .forEach(card => {

    card.addEventListener("mousemove", e => {

      const rect =
      card.getBoundingClientRect();

      const x =
      e.clientX - rect.left;

      const y =
      e.clientY - rect.top;

      const rotateY =
      (x / rect.width - 0.5) * 12;

      const rotateX =
      -(y / rect.height - 0.5) * 12;

      gsap.to(card, {
        rotateX,
        rotateY,
        duration: 0.3
      });

    });

    card.addEventListener("mouseleave", () => {

      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.4
      });

    });

  });

}

// ===============================
// CURSOR GLOW
// ===============================

const glow = document.querySelector(".cursor-glow");

if (!isMobile && glow) {

  document.addEventListener("mousemove", e => {

    gsap.to(glow, {
      left: e.clientX - 150,
      top: e.clientY - 150,
      duration: 0.4,
      ease: "power2.out"
    });

  });

}

// ===============================
// PARALLAX GLOWS
// ===============================

if (!isMobile) {

  window.addEventListener("mousemove", e => {

    gsap.to(".glow-one", {
      x:
      (e.clientX - window.innerWidth / 2) * 0.03,
      y:
      (e.clientY - window.innerHeight / 2) * 0.03,
      duration: 2
    });

    gsap.to(".glow-two", {
      x:
      -(e.clientX - window.innerWidth / 2) * 0.02,
      y:
      -(e.clientY - window.innerHeight / 2) * 0.02,
      duration: 2
    });

  });

}

// ===============================
// BUTTON HOVER
// ===============================

document
.querySelectorAll(".btn-primary,.btn-secondary")
.forEach(btn => {

  btn.addEventListener("mouseenter", () => {
    gsap.to(btn,{
      scale:1.05,
      duration:0.3
    });
  });

  btn.addEventListener("mouseleave", () => {
    gsap.to(btn,{
      scale:1,
      duration:0.3
    });
  });

});
// Founder image reveal

gsap.utils.toArray(".founder-image").forEach(img=>{

gsap.from(img,{
scale:1.2,
opacity:0,
duration:1.2,

scrollTrigger:{
trigger:img,
start:"top 85%"
}
});

});
const reveals =
document.querySelectorAll(".reveal");

function revealOnScroll(){

    reveals.forEach(card=>{

        const top =
        card.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            card.classList.add("active");
        }

    });
}

window.addEventListener(
"scroll",
revealOnScroll
);

revealOnScroll();
gsap.utils.toArray(".faq-item").forEach((el, i) => {

    gsap.from(el, {
        scrollTrigger: {
            trigger: el,
            start: "top 90%"
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        delay: i * 0.1
    });

});
// ===============================
// FAQ ACCORDION FUNCTIONALITY
// ===============================

document.addEventListener("DOMContentLoaded", function () {

  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

      // close other items (optional premium behavior)
      faqItems.forEach(i => {
        if (i !== item) i.classList.remove("active");
      });

      // toggle current
      item.classList.toggle("active");

    });

  });

});