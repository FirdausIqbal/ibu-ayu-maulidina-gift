/**
 * scene1-lamp.js
 * Scene 1: Ruangan Gelap & Tali Lampu (tarik >= 60px, ketuk/klik, atau Enter/Space).
 */
(function (app) {
  const PULL_THRESHOLD = 60;
  const MAX_PULL = 115;
  const TRANSITION_DELAY_MS = 1200;

  let sceneEl = null;
  let cordBtn = null;
  let activePointerId = null;
  let startY = 0;
  let maxDeltaY = 0;
  let transitionTimerId = null;

  function triggerLampOn() {
    if (app.state.get().lampOn) return;
    app.state.set({ lampOn: true });
    activePointerId = null;

    cordBtn.classList.add("is-springing");
    cordBtn.style.setProperty("--pull-y", "0px");

    app.audio.playSwitchSfx();

    sceneEl.classList.remove("is-flickering");
    void sceneEl.offsetWidth;
    sceneEl.classList.add("is-flickering");
    sceneEl.classList.add("is-lit");

    if (transitionTimerId !== null) {
      clearTimeout(transitionTimerId);
    }
    transitionTimerId = setTimeout(function () {
      transitionTimerId = null;
      if (app.state.get().currentScene === 1) {
        app.goToScene(2);
      }
    }, TRANSITION_DELAY_MS);
  }

  function releasePullWithoutTrigger() {
    activePointerId = null;
    cordBtn.classList.add("is-springing");
    cordBtn.style.setProperty("--pull-y", "0px");
  }

  function init() {
    const data = app.data.scene1;
    sceneEl = document.querySelector('.scene[data-scene="1"]');
    cordBtn = document.getElementById("pull-cord-btn");

    const kickerEl = document.getElementById("scene1-kicker");
    const hintEl = document.getElementById("scene1-hint");
    if (kickerEl) kickerEl.textContent = data.kicker;
    if (hintEl) hintEl.textContent = data.hint;

    const subhintEl = sceneEl ? sceneEl.querySelector(".scene-subhint") : null;
    if (subhintEl) subhintEl.textContent = data.subhint;

    if (!cordBtn) return;

    cordBtn.addEventListener("pointerdown", function (e) {
      if (app.state.get().lampOn) return;
      activePointerId = e.pointerId;
      startY = e.clientY;
      maxDeltaY = 0;
      cordBtn.classList.remove("is-springing");
      if (cordBtn.setPointerCapture) {
        try {
          cordBtn.setPointerCapture(e.pointerId);
        } catch (_err) {
          // Abaikan jika browser menolak pointer capture.
        }
      }
    });

    cordBtn.addEventListener("pointermove", function (e) {
      if (activePointerId !== e.pointerId || app.state.get().lampOn) return;
      const deltaY = Math.max(0, Math.min(MAX_PULL, e.clientY - startY));
      maxDeltaY = Math.max(maxDeltaY, deltaY);
      cordBtn.style.setProperty("--pull-y", deltaY + "px");

      if (deltaY >= PULL_THRESHOLD) {
        triggerLampOn();
      }
    });

    cordBtn.addEventListener("pointerup", function (e) {
      if (activePointerId !== e.pointerId || app.state.get().lampOn) return;
      if (maxDeltaY < 8) {
        triggerLampOn();
      } else {
        releasePullWithoutTrigger();
      }
    });

    cordBtn.addEventListener("pointercancel", function (e) {
      if (activePointerId !== e.pointerId || app.state.get().lampOn) return;
      releasePullWithoutTrigger();
    });

    cordBtn.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerLampOn();
      }
    });
  }

  function reset() {
    if (transitionTimerId !== null) {
      clearTimeout(transitionTimerId);
      transitionTimerId = null;
    }
    activePointerId = null;
    maxDeltaY = 0;
    if (sceneEl) {
      sceneEl.classList.remove("is-flickering", "is-lit");
    }
    if (cordBtn) {
      cordBtn.classList.remove("is-springing");
      cordBtn.style.setProperty("--pull-y", "0px");
    }
  }

  app.scenes = app.scenes || {};
  app.scenes.scene1 = { init: init, reset: reset };
})(window.BirthdayApp = window.BirthdayApp || {});
