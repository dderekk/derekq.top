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
    var filterGrid = document.querySelector("[data-filter-grid]");

    Array.prototype.forEach.call(filters, function (button) {
        button.addEventListener("click", function () {
            var value = button.getAttribute("data-filter");
            Array.prototype.forEach.call(filters, function (b) {
                b.setAttribute("aria-pressed", b === button ? "true" : "false");
            });
            if (!filterGrid) return;
            Array.prototype.forEach.call(filterGrid.querySelectorAll(".project"), function (project) {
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

    function renderProjects() {
        var data = window.PROJECTS || [];
        var lists = document.querySelectorAll("[data-projects]");
        Array.prototype.forEach.call(lists, function (list) {
            var category = list.getAttribute("data-projects");
            data
                .filter(function (p) { return p.category === category; })
                .sort(function (a, b) { return (a.displayOrder || 0) - (b.displayOrder || 0); })
                .forEach(function (p) { list.appendChild(projectCard(p)); });
        });
    }

    var IMAGE_DIR = "assets/img/projects/";
    var MAX_TAGS = 6;
    var DEMO_LABELS = {
        linkedin: "Watch Demo on LinkedIn",
        youtube: "Watch Demo on YouTube",
        "local-video": "Watch Demo",
        external: "View Demo"
    };
    var ICONS = {
        linkedin: '<svg class="icon icon-fill" aria-hidden="true" viewBox="0 0 24 24"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-4.98c0-1.19-.02-2.72-1.66-2.72-1.66 0-1.91 1.3-1.91 2.63V21h-4z"/></svg>',
        external: '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
        play: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg>'
    };

    function el(tag, attrs, children) {
        var node = document.createElement(tag);
        Object.keys(attrs || {}).forEach(function (key) {
            if (attrs[key] !== null && attrs[key] !== undefined) node.setAttribute(key, attrs[key]);
        });
        (children || []).forEach(function (child) {
            node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
        });
        return node;
    }

    function newTabText() {
        return el("span", { "class": "sr-only" }, [" (opens in a new tab)"]);
    }

    function externalLink(href, className, children) {
        var link = el("a", { "class": className, href: href, target: "_blank", rel: "noopener noreferrer" }, children);
        link.appendChild(newTabText());
        return link;
    }

    function projectCard(p) {
        var item = el("li", {
            "class": "project" + (p.featured ? " project-featured" : ""),
            id: p.id ? "project-" + p.id : null,
            "data-category": p.filter || null
        });

        if (p.thumbnail) {
            var img = el("img", {
                src: p.thumbnail.indexOf("/") === -1 ? IMAGE_DIR + p.thumbnail : p.thumbnail,
                width: p.thumbnailWidth,
                height: p.thumbnailHeight,
                alt: p.thumbnailAlt || "",
                loading: "lazy",
                decoding: "async"
            });
            if (p.thumbnailPosition) img.style.objectPosition = p.thumbnailPosition;

            var media;
            if (p.demoUrl) {
                media = el("a", {
                    "class": "project-media project-media-demo",
                    href: p.demoUrl,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    tabindex: "-1",
                    "aria-hidden": "true"
                }, [img]);
                var play = el("span", { "class": "play-badge" });
                play.innerHTML = ICONS.play;
                media.appendChild(play);
            } else {
                media = el("div", { "class": "project-media" }, [img]);
            }
            item.appendChild(media);
        }

        var body = el("div", { "class": "project-body" });
        body.appendChild(el("h3", {}, [p.title]));
        if (p.subtitle) body.appendChild(el("p", { "class": "project-subtitle" }, [p.subtitle]));
        if (p.description) body.appendChild(el("p", { "class": "project-description" }, [p.description]));

        var tech = p.technologies || [];
        if (tech.length) {
            var tags = el("ul", { "class": "project-tags", "aria-label": "Technologies" });
            var visible = tech.length > MAX_TAGS ? MAX_TAGS - 1 : tech.length;
            tech.forEach(function (name, i) {
                var tag = el("li", {}, [name]);
                if (i >= visible) tag.hidden = true;
                tags.appendChild(tag);
            });
            if (visible < tech.length) {
                var more = el("button", {
                    type: "button",
                    "class": "tag-more",
                    "aria-expanded": "false",
                    "aria-label": "Show " + (tech.length - visible) + " more technologies"
                }, ["+" + (tech.length - visible)]);
                more.addEventListener("click", function () {
                    Array.prototype.forEach.call(tags.querySelectorAll("li[hidden]"), function (li) { li.hidden = false; });
                    more.parentNode.remove();
                });
                tags.appendChild(el("li", { "class": "tag-more-item" }, [more]));
            }
            body.appendChild(tags);
        }

        if (p.features && p.features.length) {
            var list = el("ul", {}, p.features.map(function (f) { return el("li", {}, [f]); }));
            body.appendChild(el("details", { "class": "project-features" }, [
                el("summary", {}, ["Key features"]),
                list
            ]));
        }

        var actions = el("p", { "class": "project-actions" });
        if (p.demoUrl) {
            var type = DEMO_LABELS[p.demoType] ? p.demoType : "external";
            var demo = externalLink(p.demoUrl, "project-demo", []);
            demo.insertAdjacentHTML("afterbegin", (type === "linkedin" ? ICONS.linkedin : ICONS.external) + "<span>" + DEMO_LABELS[type] + "</span>");
            actions.appendChild(demo);
        }
        if (p.githubUrl) {
            actions.appendChild(externalLink(p.githubUrl, "project-source", ["GitHub"]));
        }
        if (actions.childNodes.length) body.appendChild(actions);

        item.appendChild(body);
        return item;
    }

    renderProjects();
})();
