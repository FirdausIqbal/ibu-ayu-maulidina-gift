/**
 * scene6-closing.js
 * Scene 6: Penutup & Kembali ke Awal (reset total state dan BGM).
 */
(function (app) {
  let restartBtn = null;
  let isResetting = false;

  function init() {
    const data = app.data.scene6;
    const stampEl = document.getElementById("closing-stamp");
    const titleEl = document.getElementById("closing-title");
    const msgEl = document.getElementById("closing-message");
    const metaEl = document.getElementById("closing-meta");
    restartBtn = document.getElementById("restart-btn");

    if (stampEl) stampEl.textContent = data.stamp;
    if (titleEl) titleEl.textContent = data.title;
    if (msgEl) msgEl.textContent = data.message;
    if (metaEl) metaEl.textContent = data.meta;
    if (restartBtn) restartBtn.textContent = data.restartButton;

    if (restartBtn) {
      restartBtn.addEventListener("click", function () {
        if (isResetting) return;
        isResetting = true;
        restartBtn.disabled = true;

        app.audio.stopAndResetBgm().then(function () {
          app.resetExperience();
          isResetting = false;
          restartBtn.disabled = false;
        });
      });
    }
  }

  function onEnter() {
    if (app.effects) {
      app.effects.launchConfetti({ count: 42 });
      app.effects.launchBalloons({ count: 9 });
    }
  }

  function reset() {
    isResetting = false;
    if (restartBtn) restartBtn.disabled = false;
  }

  app.scenes = app.scenes || {};
  app.scenes.scene6 = { init: init, onEnter: onEnter, reset: reset };
})(window.BirthdayApp = window.BirthdayApp || {});
