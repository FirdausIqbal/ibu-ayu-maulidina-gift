/**
 * scene3-projector.js
 * Scene 3: Proyektor Foto Kenangan (arsip counter, stempel, shutter blink & Ken Burns).
 */
(function (app) {
  let counterEl = null;
  let dateEl = null;
  let imageEl = null;
  let shutterEl = null;
  let locationEl = null;
  let captionEl = null;
  let dotsContainer = null;
  let prevBtn = null;
  let nextBtn = null;
  let continueBtn = null;
  let skipBtn = null;
  let swipeStartX = null;

  function padTwo(num) {
    return String(num).padStart(2, "0");
  }

  function buildDots(total) {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = "";
    for (let i = 0; i < total; i += 1) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "proj-dot";
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", "Slide " + (i + 1));
      dot.addEventListener("click", function () {
        goToSlide(i, true);
      });
      dotsContainer.appendChild(dot);
    }
  }

  function renderSlide(animateTransition) {
    const slides = app.data.scene3.slides;
    const state = app.state.get();
    const idx = Math.max(0, Math.min(slides.length - 1, state.projectorIndex));
    const slide = slides[idx];
    if (!slide) return;

    if (idx === slides.length - 1 && !state.visitedLastSlide) {
      app.state.set({ visitedLastSlide: true });
    }

    if (animateTransition && shutterEl) {
      shutterEl.classList.remove("is-blinking");
      void shutterEl.offsetWidth;
      shutterEl.classList.add("is-blinking");
    }

    if (imageEl) {
      imageEl.classList.remove("is-kenburns");
      imageEl.src = slide.image;
      imageEl.alt = slide.alt || slide.caption || "";
      void imageEl.offsetWidth;
      imageEl.classList.add("is-kenburns");
    }

    if (counterEl) {
      counterEl.textContent = "ARSIP " + padTwo(idx + 1) + " / " + padTwo(slides.length);
    }
    if (dateEl) dateEl.textContent = slide.dateStamp;
    if (locationEl) locationEl.textContent = slide.location;
    if (captionEl) captionEl.textContent = slide.caption;

    if (prevBtn) prevBtn.disabled = idx === 0;
    if (nextBtn) nextBtn.disabled = idx === slides.length - 1;

    if (dotsContainer) {
      const dots = dotsContainer.querySelectorAll(".proj-dot");
      dots.forEach(function (dot, dotIdx) {
        const active = dotIdx === idx;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", String(active));
      });
    }

    const hasVisitedLast = app.state.get().visitedLastSlide;
    if (continueBtn) continueBtn.hidden = !hasVisitedLast;
    if (skipBtn) skipBtn.hidden = hasVisitedLast;
  }

  function goToSlide(targetIdx, animateTransition) {
    const slides = app.data.scene3.slides;
    const clamped = Math.max(0, Math.min(slides.length - 1, targetIdx));
    if (clamped === app.state.get().projectorIndex && animateTransition) return;
    app.state.set({ projectorIndex: clamped });
    renderSlide(animateTransition);
  }

  function init() {
    const data = app.data.scene3;
    const sceneEl = document.querySelector('.scene[data-scene="3"]');
    counterEl = document.getElementById("proj-counter");
    dateEl = document.getElementById("proj-date");
    imageEl = document.getElementById("projector-image");
    shutterEl = document.getElementById("projector-shutter");
    locationEl = document.getElementById("proj-location");
    captionEl = document.getElementById("proj-caption");
    dotsContainer = document.getElementById("proj-dots");
    prevBtn = document.getElementById("proj-prev-btn");
    nextBtn = document.getElementById("proj-next-btn");
    continueBtn = document.getElementById("proj-continue-btn");
    skipBtn = document.getElementById("proj-skip-btn");

    const kickerEl = sceneEl ? sceneEl.querySelector(".archive-kicker") : null;
    if (kickerEl) kickerEl.textContent = data.kicker;
    if (prevBtn) prevBtn.textContent = data.prevButton;
    if (nextBtn) nextBtn.textContent = data.nextButton;
    if (continueBtn) continueBtn.textContent = data.continueButton;
    if (skipBtn) skipBtn.textContent = data.skipButton;

    buildDots(data.slides.length);
    renderSlide(false);

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        goToSlide(app.state.get().projectorIndex - 1, true);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        goToSlide(app.state.get().projectorIndex + 1, true);
      });
    }

    const viewport = sceneEl ? sceneEl.querySelector(".projector-viewport") : null;
    if (viewport) {
      viewport.addEventListener("pointerdown", function (e) {
        swipeStartX = e.clientX;
      });
      viewport.addEventListener("pointerup", function (e) {
        if (swipeStartX === null) return;
        const deltaX = e.clientX - swipeStartX;
        swipeStartX = null;
        if (deltaX <= -40) {
          goToSlide(app.state.get().projectorIndex + 1, true);
        } else if (deltaX >= 40) {
          goToSlide(app.state.get().projectorIndex - 1, true);
        }
      });
      viewport.addEventListener("pointercancel", function () {
        swipeStartX = null;
      });
    }

    if (continueBtn) {
      continueBtn.addEventListener("click", function () {
        app.goToScene(4);
      });
    }
    if (skipBtn) {
      skipBtn.addEventListener("click", function () {
        app.goToScene(4);
      });
    }
  }

  function onEnter() {
    renderSlide(true);
  }

  function reset() {
    renderSlide(false);
  }

  app.scenes = app.scenes || {};
  app.scenes.scene3 = { init: init, onEnter: onEnter, reset: reset };
})(window.BirthdayApp = window.BirthdayApp || {});
