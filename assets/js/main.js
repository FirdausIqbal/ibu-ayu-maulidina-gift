/**
 * main.js
 * Entry point: inisialisasi seluruh scene, navigasi antar-scene, kontrol mute global, dan reset total.
 */
(function (app) {
  let sceneEls = [];

  function focusSceneTarget(sceneEl) {
    if (!sceneEl) return;
    const target = sceneEl.querySelector("button:not([hidden]):not([disabled]), h1, h2");
    if (target && typeof target.focus === "function") {
      try {
        target.focus({ preventScroll: true });
      } catch (_err) {
        target.focus();
      }
    }
  }

  function goToScene(sceneNumber) {
    const targetNum = Number(sceneNumber);
    app.state.set({ currentScene: targetNum });

    let activeEl = null;
    sceneEls.forEach(function (el) {
      if (Number(el.getAttribute("data-scene")) === targetNum) {
        activeEl = el;
      }
    });

    // Lepaskan fokus dari scene sebelumnya sebelum memasang aria-hidden/inert
    const activeFocused = document.activeElement;
    if (
      activeFocused &&
      typeof activeFocused.blur === "function" &&
      activeFocused.closest &&
      activeFocused.closest(".scene") &&
      (!activeEl || !activeEl.contains(activeFocused))
    ) {
      activeFocused.blur();
    }

    sceneEls.forEach(function (el) {
      const isTarget = el === activeEl;
      el.classList.toggle("is-active", isTarget);
      el.inert = !isTarget;
      el.setAttribute("aria-hidden", String(!isTarget));
    });

    const controller = app.scenes["scene" + targetNum];
    if (controller && typeof controller.onEnter === "function") {
      controller.onEnter();
    }

    if (targetNum === 2 && app.effects) {
      app.effects.launchBalloons({ count: 5, ambient: true });
    }

    if (activeEl) {
      requestAnimationFrame(function () {
        focusSceneTarget(activeEl);
      });
    }
  }

  function resetExperience() {
    if (app.effects) {
      app.effects.clearEffects();
    }
    app.state.resetAll();
    Object.keys(app.scenes).forEach(function (key) {
      const scene = app.scenes[key];
      if (scene && typeof scene.reset === "function") {
        scene.reset();
      }
    });
    goToScene(1);
  }

  function bootstrap() {
    if (app.data && app.data.pageTitle) {
      document.title = app.data.pageTitle;
    }

    sceneEls = Array.prototype.slice.call(document.querySelectorAll(".scene[data-scene]"));

    const muteBtn = document.getElementById("global-mute-btn");
    if (muteBtn) {
      muteBtn.addEventListener("click", function () {
        app.audio.toggleMute();
      });
    }

    Object.keys(app.scenes).forEach(function (key) {
      const scene = app.scenes[key];
      if (scene && typeof scene.init === "function") {
        scene.init();
      }
    });

    goToScene(1);
  }

  app.goToScene = goToScene;
  app.resetExperience = resetExperience;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})(window.BirthdayApp = window.BirthdayApp || {});
