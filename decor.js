/* KRAZE decor layer. Runs after the page script. Safe if elements are missing. */
(function () {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // scroll progress bar
    var bar = document.createElement("div");
    bar.className = "decor-progress";
    document.body.appendChild(bar);

    function onScroll() {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        var p = max > 0 ? window.scrollY / max : 0;
        bar.style.transform = "scaleX(" + Math.min(Math.max(p, 0), 1) + ")";
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (reduce || !("IntersectionObserver" in window)) {
        bar.style.display = reduce ? "none" : "";
        return;
    }

    // gold rule above each section heading label
    document.querySelectorAll(".section-label").forEach(function (el) {
        var rule = document.createElement("span");
        rule.className = "decor-rule";
        el.parentNode.insertBefore(rule, el);
    });

    // soft fade for plain paragraphs in sections
    document.querySelectorAll("section p").forEach(function (el) {
        if (el.classList.contains("split-text") || el.classList.contains("intro-fade") || el.classList.contains("reveal-up")) return;
        el.classList.add("decor-fade");
    });

    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (e.isIntersecting) {
                e.target.classList.add("is-in");
                io.unobserve(e.target);
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll(".decor-rule, .decor-fade").forEach(function (el) { io.observe(el); });
})();
