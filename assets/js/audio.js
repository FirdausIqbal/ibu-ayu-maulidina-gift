/**
 * audio.js
 * Pengelola efek suara saklar dan musik latar (fade-in 0 -> 0.45, mute, fade-out & reset).
 */
(function (app) {
  const TARGET_VOLUME = 0.45;
  let fadeTimerId = null;

  function getElements() {
    return {
      bgm: document.getElementById("bgm-audio"),
      sfxSwitch: document.getElementById("sfx-switch-audio"),
      muteBtn: document.getElementById("global-mute-btn"),
      muteLabel: document.getElementById("global-mute-label"),
    };
  }

  function clearFadeTimer() {
    if (fadeTimerId !== null) {
      clearInterval(fadeTimerId);
      fadeTimerId = null;
    }
  }

  function syncMuteUi(isMuted) {
    const { muteBtn, muteLabel } = getElements();
    if (!muteBtn || !muteLabel) return;
    muteBtn.classList.toggle("is-muted", isMuted);
    muteBtn.setAttribute("aria-pressed", String(isMuted));
    muteLabel.textContent = isMuted ? "Unmute" : "Mute";
  }

  function showMuteButton(visible) {
    const { muteBtn } = getElements();
    if (!muteBtn) return;
    muteBtn.hidden = !visible;
  }

  function playSwitchSfx() {
    const { sfxSwitch } = getElements();
    if (!sfxSwitch) return;
    try {
      sfxSwitch.currentTime = 0;
      const playPromise = sfxSwitch.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(function () {
          // Abaikan diam-diam jika file SFX belum tersedia atau diblokir.
        });
      }
    } catch (_err) {
      // Tetap lanjutkan alur lampu.
    }
  }

  function startBgmFadeIn() {
    const { bgm } = getElements();
    if (!bgm) {
      return Promise.resolve({ ok: false, reason: "no-element" });
    }

    clearFadeTimer();
    bgm.muted = false;
    bgm.volume = 0;

    let playPromise;
    try {
      playPromise = bgm.play();
    } catch (_err) {
      return Promise.resolve({ ok: false, reason: "play-error" });
    }

    const onPlaybackStarted = function () {
      app.state.set({ musicStarted: true, isMuted: false });
      syncMuteUi(false);
      showMuteButton(true);

      const step = 0.025;
      fadeTimerId = setInterval(function () {
        if (!bgm || bgm.paused) {
          clearFadeTimer();
          return;
        }
        const nextVol = Math.min(TARGET_VOLUME, Number((bgm.volume + step).toFixed(3)));
        bgm.volume = nextVol;
        if (nextVol >= TARGET_VOLUME) {
          clearFadeTimer();
        }
      }, 80);

      return { ok: true };
    };

    if (playPromise && typeof playPromise.then === "function") {
      return playPromise.then(onPlaybackStarted).catch(function () {
        app.state.set({ musicStarted: false, isMuted: false });
        return { ok: false, reason: "load-or-autoplay-failed" };
      });
    }

    return Promise.resolve(onPlaybackStarted());
  }

  function toggleMute() {
    const { bgm } = getElements();
    const current = app.state.get();
    const nextMuted = !current.isMuted;

    if (bgm) {
      bgm.muted = nextMuted;
    }
    app.state.set({ isMuted: nextMuted });
    syncMuteUi(nextMuted);
  }

  function stopAndResetBgm() {
    const { bgm } = getElements();
    clearFadeTimer();
    showMuteButton(false);
    syncMuteUi(false);

    if (!bgm) {
      return Promise.resolve();
    }

    if (bgm.paused || bgm.volume <= 0.02) {
      bgm.pause();
      bgm.currentTime = 0;
      bgm.muted = false;
      bgm.volume = 0;
      return Promise.resolve();
    }

    return new Promise(function (resolve) {
      const step = Math.max(0.04, bgm.volume / 8);
      fadeTimerId = setInterval(function () {
        const nextVol = Math.max(0, Number((bgm.volume - step).toFixed(3)));
        bgm.volume = nextVol;
        if (nextVol <= 0) {
          clearFadeTimer();
          bgm.pause();
          bgm.currentTime = 0;
          bgm.muted = false;
          resolve();
        }
      }, 45);
    });
  }

  app.audio = {
    playSwitchSfx: playSwitchSfx,
    startBgmFadeIn: startBgmFadeIn,
    toggleMute: toggleMute,
    stopAndResetBgm: stopAndResetBgm,
    showMuteButton: showMuteButton,
    syncMuteUi: syncMuteUi,
  };
})(window.BirthdayApp = window.BirthdayApp || {});
