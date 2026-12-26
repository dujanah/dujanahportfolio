// Motion and small interactions. The site works without this file.
(function () {
  var root = document.documentElement;
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (q, el) { return Array.prototype.slice.call((el || document).querySelectorAll(q)); };

  /* fade things up as they scroll into view */
  var hidden = $("[data-reveal]");
  if ("IntersectionObserver" in window) {
    var seen = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (e) {
        if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
        e.target.style.setProperty("--wait", (n++ * 0.09) + "s");
        e.target.classList.add("in");
        setTimeout(function () { e.target.style.setProperty("--wait", "0s"); }, 1200);
        seen.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    hidden.forEach(function (el) { seen.observe(el); });
  } else {
    hidden.forEach(function (el) { el.classList.add("in"); });
  }

  /* progress line, drifting shapes, current section in the menu */
  var bar = document.querySelector(".topbar");
  var drift = $("[data-drift]");
  var links = $("nav a").filter(function (a) { return a.hash && document.querySelector(a.hash); });
  var lastY = scrollY, queued = false;

  function onScroll() {
    queued = false;
    var y = scrollY, max = root.scrollHeight - innerHeight;
    bar.style.setProperty("--p", max > 0 ? Math.min(1, y / max) : 0);
    if (Math.abs(y - lastY) > 6) { bar.classList.toggle("away", y > lastY && y > 200); lastY = y; }
    if (!calm) drift.forEach(function (el) {
      var r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > innerHeight + 100) return;
      var hero = el.classList.contains("hero-layer");
      var t = hero ? y / 600 : (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      el.style.setProperty("--dy", (t * el.dataset.drift).toFixed(1) + "px");
    });
    var now = null;
    links.forEach(function (a) {
      if (document.querySelector(a.hash).getBoundingClientRect().top < innerHeight * 0.4) now = a;
    });
    if (links.length && max > 0 && y >= max - 4) now = links[links.length - 1];
    links.forEach(function (a) {
      if (a === now) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  onScroll();

  /* things that lean toward the mouse */
  if (!calm && matchMedia("(hover: hover)").matches) {
    $(".intro, .contact-card").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--px", ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3));
        el.style.setProperty("--py", ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
      });
    });
    $(".project").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--mx", (e.clientX - r.left) + "px");
        el.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  /* the name decodes itself on load, and again when you hover it */
  var name = document.getElementById("name");
  if (name && !calm) {
    var text = name.textContent, busy = false, glyphs = "0123456789abcdef#%&/<>";
    var decode = function () {
      if (busy) return;
      busy = true;
      name.setAttribute("aria-label", text);
      name.innerHTML = "";
      text.split(" ").forEach(function (w, i) {
        if (i) name.appendChild(document.createTextNode(" "));
        var word = document.createElement("span");
        word.className = "word";
        word.setAttribute("aria-hidden", "true");
        w.split("").forEach(function (c) {
          var s = document.createElement("span");
          s.className = "ch"; s.textContent = c; word.appendChild(s);
        });
        name.appendChild(word);
      });
      var chars = $(".ch", name).map(function (el) { return { el: el, c: el.textContent, w: el.getBoundingClientRect().width }; });
      chars.forEach(function (o) { o.el.style.width = o.w + "px"; o.el.classList.add("off"); });
      var start = performance.now(), last = 0;
      requestAnimationFrame(function step(t) {
        var done = true, swap = t - last > 45;
        if (swap) last = t;
        chars.forEach(function (o, i) {
          if (t - start > 260 + i * 70) {
            if (o.el.textContent !== o.c || o.el.classList.contains("off")) { o.el.textContent = o.c; o.el.classList.remove("off"); }
          } else {
            done = false;
            if (swap) o.el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
          }
        });
        if (!done) return requestAnimationFrame(step);
        name.textContent = text; name.removeAttribute("aria-label"); busy = false;
      });
    };
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(decode);
    name.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") decode(); });
  }

  /* pick a skill, see where it was used */
  var out = document.getElementById("skill-out");
  if (out) {
    var hint = out.textContent, picked = null;
    out.hidden = false;
    $(".chips [data-used]").forEach(function (chip) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = chip.textContent; b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", function () {
        if (picked) picked.setAttribute("aria-pressed", "false");
        if (picked === b) { picked = null; out.textContent = hint; return; }
        picked = b; b.setAttribute("aria-pressed", "true");
        out.textContent = "I used " + b.textContent.replace(/ \(.*/, "") + " in: ";
        chip.dataset.used.split(" ").forEach(function (id, i) {
          var target = document.getElementById(id);
          if (!target) return;
          if (i) out.appendChild(document.createTextNode(", "));
          var a = document.createElement("a");
          a.href = "#" + id; a.textContent = target.querySelector("h3").textContent;
          a.addEventListener("click", function () {
            target.classList.add("in", "flash");
            setTimeout(function () { target.classList.remove("flash"); }, 2200);
          });
          out.appendChild(a);
        });
      });
      chip.replaceWith(b);
    });
  }

  /* copy email */
  var copy = document.getElementById("copy-email");
  if (copy && navigator.clipboard) {
    copy.hidden = false;
    var label = copy.textContent;
    copy.addEventListener("click", function () {
      navigator.clipboard.writeText(copy.dataset.email).then(function () { copy.textContent = "Copied"; },
        function () { copy.textContent = copy.dataset.email; });
      setTimeout(function () { copy.textContent = label; }, 2500);
    });
  }
})();
