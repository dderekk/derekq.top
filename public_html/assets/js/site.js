(function () {
    "use strict";

    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    var navLinks = nav ? nav.querySelectorAll("a[href^='#']") : [];

    function setMenu(open) {
        if (!toggle || !nav) return;
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        nav.classList.toggle("is-open", open);
    }

    if (toggle && nav) {
        toggle.addEventListener("click", function () {
            setMenu(toggle.getAttribute("aria-expanded") !== "true");
        });

        Array.prototype.forEach.call(navLinks, function (link) {
            link.addEventListener("click", function () {
                setMenu(false);
            });
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && nav.classList.contains("is-open")) {
                setMenu(false);
                toggle.focus();
            }
        });

        document.addEventListener("click", function (event) {
            if (nav.classList.contains("is-open") && !nav.contains(event.target) && !toggle.contains(event.target)) {
                setMenu(false);
            }
        });
    }

    var tracked = [];
    Array.prototype.forEach.call(navLinks, function (link) {
        var section = document.getElementById(link.getAttribute("href").slice(1));
        if (section) tracked.push({ link: link, section: section });
    });

    function updateActiveLink() {
        var marker = window.innerHeight * 0.35;
        var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        var current = null;
        tracked.forEach(function (item) {
            if (item.section.getBoundingClientRect().top <= marker) current = item;
        });
        if (atBottom && tracked.length) current = tracked[tracked.length - 1];
        tracked.forEach(function (item) {
            item.link.classList.toggle("is-active", item === current);
        });
    }

    var ticking = false;
    function onScroll() {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
            if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
            updateActiveLink();
            ticking = false;
        });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    var filters = document.querySelectorAll(".filter");
    var projects = document.querySelectorAll(".project");

    Array.prototype.forEach.call(filters, function (button) {
        button.addEventListener("click", function () {
            var value = button.getAttribute("data-filter");
            Array.prototype.forEach.call(filters, function (b) {
                b.setAttribute("aria-pressed", b === button ? "true" : "false");
            });
            Array.prototype.forEach.call(projects, function (project) {
                project.hidden = value !== "all" && project.getAttribute("data-category") !== value;
            });
        });
    });

    var revealItems = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { rootMargin: "0px 0px -8% 0px" });
        Array.prototype.forEach.call(revealItems, function (item) {
            revealObserver.observe(item);
        });
    } else {
        Array.prototype.forEach.call(revealItems, function (item) {
            item.classList.add("is-visible");
        });
    }

    var year = document.querySelector("[data-year]");
    if (year) year.textContent = String(new Date().getFullYear());
})();
