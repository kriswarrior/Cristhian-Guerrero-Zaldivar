// Vanilla client-side behavior. No dependencies.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ---------- Language preference ---------- */
// Clicking the switcher records the explicit choice so auto-detect never overrides it.
$$("[data-set-lang]").forEach((el) => {
  el.addEventListener("click", () => {
    try {
      localStorage.setItem("lang", el.dataset.setLang);
    } catch (e) {}
  });
});

/* ---------- Live UTC clock ---------- */
const utc = $$("[data-utc]");
if (utc.length) {
  const pad = (n) => String(n).padStart(2, "0");
  const tick = () => {
    const d = new Date();
    const text = `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())} ${pad(
      d.getUTCHours(),
    )}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`;
    utc.forEach((el) => (el.textContent = text));
  };
  tick();
  setInterval(tick, 1000);
}

/* ---------- Reveal on scroll ---------- */
const revealEls = $$(".reveal");
if ("IntersectionObserver" in window && !reduceMotion) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in"));
}

/* ---------- Active nav link ---------- */
const navLinks = $$("[data-nav]");
if ("IntersectionObserver" in window && navLinks.length) {
  const map = new Map(navLinks.map((a) => [a.dataset.nav, a]));
  // "experience" has no nav entry of its own; it belongs to credentials visually.
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const key = entry.target.id === "experience" ? "credentials" : entry.target.id;
        navLinks.forEach((a) => a.classList.remove("active"));
        map.get(key)?.classList.add("active");
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  $$("main section[id]").forEach((s) => spy.observe(s));
}

/* ---------- Toast + copy ---------- */
const toast = $("#toast");
let toastTimer;
const showToast = (msg) => {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
};

const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (err) {}
    ta.remove();
    return ok;
  }
};

const dataEl = $("#palette-data");
const data = dataEl ? JSON.parse(dataEl.textContent) : null;

$$("[data-copy-email]").forEach((btn) => {
  const label = btn.textContent;
  btn.addEventListener("click", async () => {
    if (data && (await copyText(data.email))) {
      btn.textContent = btn.dataset.done;
      btn.classList.add("done");
      setTimeout(() => {
        btn.textContent = label;
        btn.classList.remove("done");
      }, 1600);
    }
  });
});

/* ---------- Command palette (Ctrl/Cmd + K) ---------- */
const dialog = $("#palette");
const input = $("#palette-input");
const list = $("#palette-list");

if (dialog && input && list && data && typeof dialog.showModal === "function") {
  let visible = [];
  let active = 0;

  const render = (query = "") => {
    const q = query.trim().toLowerCase();
    visible = data.items.filter((it) => it.label.toLowerCase().includes(q));
    active = 0;
    list.innerHTML = "";
    if (!visible.length) {
      const li = document.createElement("li");
      li.className = "palette-empty";
      li.textContent = data.empty;
      list.appendChild(li);
      return;
    }
    let lastGroup = "";
    visible.forEach((it, i) => {
      if (it.group !== lastGroup) {
        lastGroup = it.group;
        const h = document.createElement("li");
        h.className = "palette-group";
        h.setAttribute("role", "presentation");
        h.textContent = data.groups[it.group];
        list.appendChild(h);
      }
      const li = document.createElement("li");
      li.setAttribute("role", "option");
      li.dataset.index = String(i);
      li.className = "palette-item" + (i === active ? " active" : "");
      li.innerHTML = `<span></span><i aria-hidden="true">${it.external ? "↗" : it.download ? "↓" : "↵"}</i>`;
      li.firstChild.textContent = it.label;
      li.addEventListener("click", () => run(it));
      li.addEventListener("mousemove", () => setActive(i));
      list.appendChild(li);
    });
  };

  const setActive = (i) => {
    active = i;
    $$(".palette-item", list).forEach((el) =>
      el.classList.toggle("active", Number(el.dataset.index) === i),
    );
    $(".palette-item.active", list)?.scrollIntoView({ block: "nearest" });
  };

  const run = async (it) => {
    if (it.action === "copy-email") {
      dialog.close();
      if (await copyText(data.email)) showToast(it.doneLabel);
      return;
    }
    dialog.close();
    if (it.lang) {
      try {
        localStorage.setItem("lang", it.lang);
      } catch (e) {}
      window.location.href = it.href;
    } else if (it.external) {
      window.open(it.href, "_blank", "noopener,noreferrer");
    } else if (it.download) {
      const a = document.createElement("a");
      a.href = it.href;
      a.download = "";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } else if (it.href.startsWith("#")) {
      document.querySelector(it.href)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      history.replaceState(null, "", it.href);
    } else {
      window.location.href = it.href;
    }
  };

  const open = () => {
    if (dialog.open) return;
    input.value = "";
    render();
    dialog.showModal();
    input.focus();
  };

  input.addEventListener("input", () => render(input.value));
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (visible.length) setActive((active + 1) % visible.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (visible.length) setActive((active - 1 + visible.length) % visible.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (visible[active]) run(visible[active]);
    }
  });

  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  $$("[data-open-palette]").forEach((b) => b.addEventListener("click", open));
  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      dialog.open ? dialog.close() : open();
    }
  });
}
