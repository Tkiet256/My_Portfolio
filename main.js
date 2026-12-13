/* ==================== 
  toggle icon navbar 
====================== */
let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
  menuIcon.classList.toggle("bx-x");
  navbar.classList.toggle("active");
};

/* =========================== 
    Scroll Section Active Link 
============================= */
let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {
  sections.forEach((sec) => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach((links) => {
        links.classList.remove("active");
        document
          .querySelector("header nav a[href*=" + id + "]")
          .classList.add("active");
      });
    }
  });

  /* ========================
      Sticky Navbar 
=========================== */
  let header = document.querySelector("header");
  header.classList.toggle("sticky", window.scrollY > 100);

  /* ===================== 
    Menu Icon Navbar 
====================== */
  menuIcon.classList.remove("bx-x");
  navbar.classList.remove("active");
};

/* ===================== 
    Scroll Reveal 
====================== */
ScrollReveal({
  reset: true,
  distance: "80px",
  duration: 2000,
  delay: 200,
});

ScrollReveal().reveal(".home-content, .heading", { origin: "top" });
ScrollReveal().reveal(
  ".home-img, .services-container, .portfolio-box, .contact form",
  { origin: "bottom" }
);
ScrollReveal().reveal(".home-content h1, .about-img", { origin: "left" });
ScrollReveal().reveal(".home-content p, .about-content", { origin: "right" });

/* ===================== 
    Typed Js 
====================== */
const typed = new Typed(".multiple-text", {
  strings: ["an AI Engineer", "a Data Scientist"],
  typeSpeed: 100,
  backSpeed: 100,
  backDelay: 1000,
  loop: true,
});


/*======================
  Canvas Particles
=======================*/

/* ==========================================
   BLUE NETWORK - INTERACTIVE MOUSE EFFECT
========================================== */

(() => {
    const canvas = document.getElementById("particleCanvas");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let particles = [];
    let animationId;

    const mouse = {
        x: -1000,
        y: -1000,
        active: false,
        radius: 210
    };

    const CONFIG = {
        particleCount: 115,
        maxDistance: 155,
        mouseForce: 0.018,
        maxSpeed: 1.05,
        lineOpacity: 0.34
    };

    // Initialize canvas
    function resizeCanvas() {
        width = window.innerWidth;
        height = window.innerHeight;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = Math.min(
            CONFIG.particleCount,
            Math.max(45, Math.floor(width * height / 11500))
        );

        particles = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.42,
            vy: (Math.random() - 0.5) * 0.42,
            radius: Math.random() * 1.35 + 0.65,
            phase: Math.random() * Math.PI * 2
        }));
    }

    // Mouse interaction
    function handleMouseMove(e) {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.active = true;
    }

    function handleMouseLeave() {
        mouse.active = false;
    }

    // Update particle positions
    function updateParticles(time) {
        particles.forEach(p => {

            // Natural floating movement
            p.vx += Math.sin(time * 0.55 + p.phase) * 0.0008;
            p.vy += Math.cos(time * 0.48 + p.phase) * 0.0008;

            // Mouse attraction
            if (mouse.active) {
                const dx = mouse.x - p.x;
                const dy = mouse.y - p.y;

                const distance = Math.hypot(dx, dy);

                if (distance < mouse.radius && distance > 1) {
                    const force =
                        (1 - distance / mouse.radius) *
                        CONFIG.mouseForce;

                    p.vx += (dx / distance) * force;
                    p.vy += (dy / distance) * force;

                    // Slight chaotic orbital movement
                    p.vx += (-dy / distance) * force * 0.18;
                    p.vy += (dx / distance) * force * 0.18;
                }
            }

            // Smooth movement
            p.vx *= 0.992;
            p.vy *= 0.992;

            // Limit speed
            const speed = Math.hypot(p.vx, p.vy);

            if (speed > CONFIG.maxSpeed) {
                p.vx = (p.vx / speed) * CONFIG.maxSpeed;
                p.vy = (p.vy / speed) * CONFIG.maxSpeed;
            }

            p.x += p.vx;
            p.y += p.vy;

            // Screen boundaries
            if (p.x < -5) p.x = width + 5;
            if (p.x > width + 5) p.x = -5;

            if (p.y < -5) p.y = height + 5;
            if (p.y > height + 5) p.y = -5;
        });
    }

    // Draw connecting lines
    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {

                const p1 = particles[i];
                const p2 = particles[j];

                const distance = Math.hypot(
                    p1.x - p2.x,
                    p1.y - p2.y
                );

                if (distance < CONFIG.maxDistance) {
                    const opacity =
                        (1 - distance / CONFIG.maxDistance) *
                        CONFIG.lineOpacity;

                    ctx.beginPath();

                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);

                    ctx.strokeStyle =
                        `rgba(100, 166, 255, ${opacity})`;

                    ctx.lineWidth = 0.75;
                    ctx.stroke();
                }
            }
        }
    }

    // Draw glowing nodes
    function drawParticles() {
        particles.forEach(p => {
            ctx.beginPath();

            ctx.arc(
                p.x,
                p.y,
                p.radius,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = "rgba(191, 219, 254, 0.9)";
            ctx.shadowBlur = 8;
            ctx.shadowColor = "rgba(59, 130, 246, 0.9)";

            ctx.fill();
        });

        ctx.shadowBlur = 0;
    }

    // Main animation loop
    function animate() {
        ctx.clearRect(0, 0, width, height);

        const time = performance.now() * 0.001;

        updateParticles(time);
        drawConnections();
        drawParticles();

        animationId = requestAnimationFrame(animate);
    }

    // Pause animation when tab is hidden
    function handleVisibilityChange() {
        if (document.hidden) {
            cancelAnimationFrame(animationId);
        } else {
            cancelAnimationFrame(animationId);
            animate();
        }
    }

    // Start
    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("pointermove", handleMouseMove, {
        passive: true
    });

    document.addEventListener("pointerleave", handleMouseLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    animate();

})();
