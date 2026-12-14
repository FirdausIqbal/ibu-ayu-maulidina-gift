/**
 * effects.js
 * Efek perayaan murni CSS3 + Vanilla JS: confetti pastel dan balon melayang.
 */
(function (app) {
  const CONFETTI_COLORS = [
    "#E98CA3",
    "#F6C8C7",
    "#FADBB8",
    "#FCEAB8",
    "#E2D4F0",
    "#D4EFE6",
    "#FFFBF6",
  ];

  const BALLOON_THEMES = [
    { color: "#F7C5D1", shade: "#E58AA0" },
    { color: "#FFF8EC", shade: "#EED7B8" },
    { color: "#EAE0F7", shade: "#C9B3E6" },
    { color: "#FDE0D2", shade: "#F2B69C" },
    { color: "#FFF2C9", shade: "#EFD284" },
    { color: "#DFF4EC", shade: "#B4DEC8" },
  ];

  let activeTimers = [];

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function getLayer() {
    return document.getElementById("celebration-layer");
  }

  function randomBetween(min, max) {
    return min + Math.random() * (max - min);
  }

  function trackRemoval(node, delayMs) {
    const timerId = setTimeout(function () {
      if (node && node.parentNode) {
        node.parentNode.removeChild(node);
      }
      activeTimers = activeTimers.filter(function (id) {
        return id !== timerId;
      });
    }, delayMs);

    activeTimers.push(timerId);

    node.addEventListener(
      "animationend",
      function () {
        clearTimeout(timerId);
        if (node.parentNode) {
          node.parentNode.removeChild(node);
        }
      },
      { once: true }
    );
  }

  function launchConfetti(options) {
    if (prefersReducedMotion()) return;
    const layer = getLayer();
    if (!layer) return;

    const opts = options || {};
    const count = typeof opts.count === "number" ? opts.count : 45;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i += 1) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";

      const isRound = i % 5 === 0;
      const width = isRound ? randomBetween(7, 10) : randomBetween(6, 11);
      const height = isRound ? width : randomBetween(10, 16);
      const dur = randomBetween(2.8, 4.4);
      const delay = randomBetween(0, 0.75);
      const drift = randomBetween(-75, 75);
      const rot = randomBetween(360, 900) * (Math.random() > 0.5 ? 1 : -1);
      const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];

      piece.style.setProperty("--x", randomBetween(4, 96).toFixed(1) + "%");
      piece.style.setProperty("--w", width.toFixed(1) + "px");
      piece.style.setProperty("--h", height.toFixed(1) + "px");
      piece.style.setProperty("--br", isRound ? "50%" : "2px");
      piece.style.setProperty("--color", color);
      piece.style.setProperty("--dur", dur.toFixed(2) + "s");
      piece.style.setProperty("--delay", delay.toFixed(2) + "s");
      piece.style.setProperty("--drift", drift.toFixed(1) + "px");
      piece.style.setProperty("--rot", rot.toFixed(0) + "deg");

      trackRemoval(piece, (dur + delay) * 1000 + 300);
      fragment.appendChild(piece);
    }

    layer.appendChild(fragment);
  }

  function launchBalloons(options) {
    if (prefersReducedMotion()) return;
    const layer = getLayer();
    if (!layer) return;

    const opts = options || {};
    const count = typeof opts.count === "number" ? opts.count : 8;
    const ambient = Boolean(opts.ambient);
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i += 1) {
      const balloon = document.createElement("div");
      balloon.className = "balloon";

      const theme = BALLOON_THEMES[i % BALLOON_THEMES.length];
      const size = ambient ? randomBetween(38, 52) : randomBetween(42, 60);
      const dur = ambient ? randomBetween(8.5, 11.5) : randomBetween(6.5, 9.5);
      const delay = randomBetween(0, 1.8);
      const sway = randomBetween(-28, 28);
      const tilt = randomBetween(-8, 8);
      const xPos = (i + 0.5) * (92 / count) + randomBetween(-4, 4);

      balloon.style.setProperty("--x", Math.max(4, Math.min(92, xPos)).toFixed(1) + "%");
      balloon.style.setProperty("--size", size.toFixed(1) + "px");
      balloon.style.setProperty("--color", theme.color);
      balloon.style.setProperty("--shade", theme.shade);
      balloon.style.setProperty("--dur", dur.toFixed(2) + "s");
      balloon.style.setProperty("--delay", delay.toFixed(2) + "s");
      balloon.style.setProperty("--sway", sway.toFixed(1) + "px");
      balloon.style.setProperty("--tilt", tilt.toFixed(1) + "deg");
      balloon.style.setProperty("--alpha", ambient ? "0.52" : "0.9");

      const body = document.createElement("span");
      body.className = "balloon-body";

      const knot = document.createElement("span");
      knot.className = "balloon-knot";

      const stringImg = document.createElement("img");
      stringImg.className = "balloon-string";
      stringImg.src = "assets/svg/balloon-string.svg";
      stringImg.alt = "";
      stringImg.draggable = false;

      balloon.appendChild(body);
      balloon.appendChild(knot);
      balloon.appendChild(stringImg);

      trackRemoval(balloon, (dur + delay) * 1000 + 300);
      fragment.appendChild(balloon);
    }

    layer.appendChild(fragment);
  }

  function clearEffects() {
    activeTimers.forEach(function (timerId) {
      clearTimeout(timerId);
    });
    activeTimers = [];

    const layer = getLayer();
    if (layer) {
      layer.innerHTML = "";
    }
  }

  app.effects = {
    launchConfetti: launchConfetti,
    launchBalloons: launchBalloons,
    clearEffects: clearEffects,
  };
})(window.BirthdayApp = window.BirthdayApp || {});
