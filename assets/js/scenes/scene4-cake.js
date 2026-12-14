/**
 * scene4-cake.js
 * Scene 4: Kue Ulang Tahun — Tahap 4A (Nyalakan lilin) & Tahap 4B (Tahan tiup ~1.6s + asap).
 */
(function (app) {
  const BLOW_DURATION_MS = 1600;
  const DECAY_DURATION_MS = 700;

  let sceneEl = null;
  let titleEl = null;
  let instructionEl = null;
  let candlesRowEl = null;
  let candleEls = [];
  let lightBtn = null;
  let blowControlEl = null;
  let blowMeterFillEl = null;
  let blowBtn = null;
  let continueBtn = null;

  let isHolding = false;
  let rafId = null;
  let lastFrameTime = 0;

  function cancelBlowLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastFrameTime = 0;
  }

  function updateBlowVisuals(progress) {
    if (blowMeterFillEl) {
      blowMeterFillEl.style.transform = "scaleX(" + progress.toFixed(4) + ")";
    }
    if (candlesRowEl) {
      const tiltDeg = (progress * 28).toFixed(1) + "deg";
      candlesRowEl.style.setProperty("--blow-tilt", tiltDeg);
    }
  }

  function syncCandlesUi() {
    const state = app.state.get();
    const data = app.data.scene4;
    const anyLit = state.candlesLit.some(Boolean);
    const allLit = state.candlesLit.every(Boolean);

    if (sceneEl) {
      sceneEl.classList.toggle("has-lit-candles", anyLit && !state.candlesBlownOut);
    }

    candleEls.forEach(function (el, idx) {
      const lit = Boolean(state.candlesLit[idx]) && !state.candlesBlownOut;
      el.classList.toggle("is-lit", lit);
      el.classList.toggle("is-smoking", state.candlesBlownOut);
      el.disabled = lit || state.candlesBlownOut;
    });

    if (state.candlesBlownOut) {
      if (titleEl) titleEl.textContent = data.titleDone;
      if (instructionEl) instructionEl.textContent = data.instructionDone;
      if (lightBtn) lightBtn.hidden = true;
      if (blowControlEl) blowControlEl.hidden = true;
      if (continueBtn) continueBtn.hidden = false;
      return;
    }

    if (allLit) {
      if (titleEl) titleEl.textContent = data.titleBlow;
      if (instructionEl) instructionEl.textContent = data.instructionBlow;
      if (lightBtn) lightBtn.hidden = true;
      if (blowControlEl) blowControlEl.hidden = false;
      if (continueBtn) continueBtn.hidden = true;
    } else {
      if (titleEl) titleEl.textContent = data.titleLight;
      if (instructionEl) instructionEl.textContent = data.instructionLight;
      if (lightBtn) lightBtn.hidden = false;
      if (blowControlEl) blowControlEl.hidden = true;
      if (continueBtn) continueBtn.hidden = true;
    }
  }

  function lightCandle(index) {
    const state = app.state.get();
    if (state.candlesBlownOut || state.candlesLit[index]) return;
    const nextLit = state.candlesLit.slice();
    nextLit[index] = true;
    app.state.set({ candlesLit: nextLit });
    syncCandlesUi();
  }

  function lightAllCandles() {
    const state = app.state.get();
    if (state.candlesBlownOut) return;
    const nextLit = state.candlesLit.map(function () {
      return true;
    });
    app.state.set({ candlesLit: nextLit });
    syncCandlesUi();
  }

  function completeBlowOut() {
    isHolding = false;
    cancelBlowLoop();
    app.state.set({
      candlesBlownOut: true,
      blowProgress: 1,
    });
    updateBlowVisuals(0);
    syncCandlesUi();
    if (app.effects) {
      app.effects.launchConfetti({ count: 48 });
      app.effects.launchBalloons({ count: 8 });
    }
    if (continueBtn) continueBtn.focus();
  }

  function stepBlowLoop(timestamp) {
    if (!lastFrameTime) {
      lastFrameTime = timestamp;
    }
    const dt = timestamp - lastFrameTime;
    lastFrameTime = timestamp;

    const state = app.state.get();
    if (state.candlesBlownOut) {
      cancelBlowLoop();
      return;
    }

    let progress = state.blowProgress;
    if (isHolding) {
      progress = Math.min(1, progress + dt / BLOW_DURATION_MS);
    } else {
      progress = Math.max(0, progress - dt / DECAY_DURATION_MS);
    }

    app.state.set({ blowProgress: progress });
    updateBlowVisuals(progress);

    if (progress >= 1) {
      completeBlowOut();
      return;
    }

    if (isHolding || progress > 0) {
      rafId = requestAnimationFrame(stepBlowLoop);
    } else {
      cancelBlowLoop();
    }
  }

  function startHolding(e) {
    const state = app.state.get();
    if (state.candlesBlownOut || !state.candlesLit.every(Boolean)) return;
    if (isHolding) return;
    isHolding = true;

    if (e && e.pointerId !== undefined && blowBtn && blowBtn.setPointerCapture) {
      try {
        blowBtn.setPointerCapture(e.pointerId);
      } catch (_err) {
        // Abaikan jika browser menolak pointer capture.
      }
    }

    if (rafId === null) {
      lastFrameTime = 0;
      rafId = requestAnimationFrame(stepBlowLoop);
    }
  }

  function stopHolding() {
    if (!isHolding) return;
    isHolding = false;
    if (rafId === null && app.state.get().blowProgress > 0 && !app.state.get().candlesBlownOut) {
      lastFrameTime = 0;
      rafId = requestAnimationFrame(stepBlowLoop);
    }
  }

  function init() {
    const data = app.data.scene4;
    sceneEl = document.querySelector('.scene[data-scene="4"]');
    titleEl = document.getElementById("scene4-title");
    instructionEl = document.getElementById("cake-instruction");
    candlesRowEl = document.getElementById("candles-row");
    candleEls = Array.prototype.slice.call(document.querySelectorAll("#candles-row .candle"));
    lightBtn = document.getElementById("light-candles-btn");
    blowControlEl = document.getElementById("blow-control");
    blowMeterFillEl = document.getElementById("blow-meter-fill");
    blowBtn = document.getElementById("blow-candles-btn");
    continueBtn = document.getElementById("cake-continue-btn");

    const kickerEl = sceneEl ? sceneEl.querySelector(".archive-kicker") : null;
    if (kickerEl) kickerEl.textContent = data.kicker;
    if (lightBtn) lightBtn.textContent = data.lightButton;
    if (blowBtn) blowBtn.textContent = data.blowButton;
    if (continueBtn) continueBtn.textContent = data.continueButton;

    candleEls.forEach(function (el, idx) {
      el.addEventListener("click", function () {
        lightCandle(idx);
      });
    });

    if (lightBtn) {
      lightBtn.addEventListener("click", lightAllCandles);
    }

    if (blowBtn) {
      blowBtn.addEventListener("pointerdown", function (e) {
        e.preventDefault();
        startHolding(e);
      });
      blowBtn.addEventListener("pointerup", stopHolding);
      blowBtn.addEventListener("pointercancel", stopHolding);
      blowBtn.addEventListener("pointerleave", stopHolding);

      blowBtn.addEventListener("keydown", function (e) {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) {
          e.preventDefault();
          startHolding();
        }
      });
      blowBtn.addEventListener("keyup", function (e) {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          stopHolding();
        }
      });
      blowBtn.addEventListener("blur", stopHolding);
    }

    if (continueBtn) {
      continueBtn.addEventListener("click", function () {
        app.goToScene(5);
      });
    }

    updateBlowVisuals(0);
    syncCandlesUi();
  }

  function reset() {
    isHolding = false;
    cancelBlowLoop();
    updateBlowVisuals(0);
    syncCandlesUi();
  }

  app.scenes = app.scenes || {};
  app.scenes.scene4 = { init: init, reset: reset };
})(window.BirthdayApp = window.BirthdayApp || {});
