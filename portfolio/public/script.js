const toggleButton = document.querySelector(".togglebtn");
const navLinks = document.querySelector(".navlinks");
const navItems = document.querySelectorAll(".navlinks a");

function closeMenu() {
    if (!toggleButton || !navLinks) return;

    toggleButton.classList.remove("click");
    toggleButton.setAttribute("aria-expanded", "false");
    toggleButton.setAttribute("aria-label", "Abrir menu");
    navLinks.classList.remove("open");
}

if (toggleButton && navLinks) {
    toggleButton.addEventListener("click", function () {
        const isOpen = this.getAttribute("aria-expanded") === "true";
        this.classList.toggle("click", !isOpen);
        this.setAttribute("aria-expanded", String(!isOpen));
        this.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
        navLinks.classList.toggle("open", !isOpen);
    });

    navItems.forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeMenu();
    });
}

const sections = document.querySelectorAll(".hero-header[id], main section[id], main article[id]");

function updateActiveNavigation() {
    const scrollPosition = window.scrollY + 120;
    let activeSection = sections[0];

    sections.forEach(function (section) {
        if (section.offsetTop <= scrollPosition) activeSection = section;
    });

    navItems.forEach(function (link) {
        const isActive = activeSection && link.getAttribute("href") === "#" + activeSection.id;
        link.classList.toggle("active", Boolean(isActive));

        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

window.addEventListener("scroll", updateActiveNavigation, { passive: true });
window.addEventListener("load", updateActiveNavigation);

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hero = document.querySelector(".hero-header");

if (hero && !prefersReducedMotion) {
    let parallaxFrameRequested = false;

    function updateHeroParallax() {
        const progress = Math.max(-60, Math.min(60, -hero.getBoundingClientRect().top * 0.12));
        hero.style.setProperty("--hero-parallax", progress + "px");
        hero.style.setProperty("--portrait-parallax", progress * -0.2 + "px");
        parallaxFrameRequested = false;
    }

    window.addEventListener("scroll", function () {
        if (parallaxFrameRequested) return;
        parallaxFrameRequested = true;
        window.requestAnimationFrame(updateHeroParallax);
    }, { passive: true });

    updateHeroParallax();
}

if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const revealTargets = document.querySelectorAll(
        ".section-header, .sobre-copy, .trajetoria-card, .competencia-card, .projeto-card, .contato-card"
    );

    if (revealTargets.length) {
        document.documentElement.classList.add("motion-ready");
        revealTargets.forEach((element) => element.setAttribute("data-reveal", ""));

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

        revealTargets.forEach((element) => revealObserver.observe(element));
    }
}
