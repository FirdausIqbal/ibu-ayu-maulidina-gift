/**
 * scene2-music.js
 * Scene 2: Pemutar Piringan Hitam & Aktivasi Musik Latar (fade-in 0 -> 0.45).
 */
(function (app) {
  let turntableEl = null;
  let waveEl = null;
  let statusEl = null;
  let startBtn = null;
  let nextBtn = null;
  let isStarting = false;

  function init() {
    const data = app.data.scene2;
    const sceneEl = document.querySelector('.scene[data-scene="2"]');
    turntableEl = document.getElementById("turntable-stage");
    waveEl = document.getElementById("audio-wave");
    statusEl = document.getElementById("music-status");
    startBtn = document.getElementById("music-start-btn");
    nextBtn = document.getElementById("music-next-btn");

    const kickerEl = sceneEl ? sceneEl.querySelector(".archive-kicker") : null;
    const titleEl = document.getElementById("scene2-title");
    if (kickerEl) kickerEl.textContent = data.kicker;
    if (titleEl) titleEl.textContent = data.title;
    if (statusEl) statusEl.textContent = data.idleStatus;
    if (startBtn) startBtn.textContent = data.startButton;
    if (nextBtn) nextBtn.textContent = data.nextButton;

    if (startBtn) {
      startBtn.addEventListener("click", function () {
        if (isStarting) return;
        isStarting = true;
        startBtn.disabled = true;

        app.audio.startBgmFadeIn().then(function (result) {
          isStarting = false;
          if (result && result.ok) {
            if (turntableEl) turntableEl.classList.add("is-playing");
            if (waveEl) waveEl.classList.add("is-active");
            if (statusEl) statusEl.textContent = data.playingStatus;
          } else {
            if (statusEl) statusEl.textContent = data.fallbackStatus;
          }

          startBtn.hidden = true;
          if (nextBtn) {
            nextBtn.hidden = false;
            nextBtn.focus();
          }
        });
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        app.goToScene(3);
      });
    }
  }

  function reset() {
    const data = app.data.scene2;
    isStarting = false;
    if (turntableEl) turntableEl.classList.remove("is-playing");
    if (waveEl) waveEl.classList.remove("is-active");
    if (statusEl) statusEl.textContent = data.idleStatus;
    if (startBtn) {
      startBtn.disabled = false;
      startBtn.hidden = false;
    }
    if (nextBtn) {
      nextBtn.hidden = true;
    }
  }

  app.scenes = app.scenes || {};
  app.scenes.scene2 = { init: init, reset: reset };
})(window.BirthdayApp = window.BirthdayApp || {});
