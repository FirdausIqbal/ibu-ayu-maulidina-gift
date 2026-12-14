/**
 * state.js
 * Pengelola state terpusat untuk seluruh 6 scene dan fitur reset total.
 */
(function (app) {
  function createInitialState() {
    return {
      currentScene: 1,
      lampOn: false,
      musicStarted: false,
      isMuted: false,
      projectorIndex: 0,
      visitedLastSlide: false,
      candlesLit: [false, false, false],
      candlesBlownOut: false,
      blowProgress: 0,
      letterIndex: 0,
      fullLetterOpen: false,
    };
  }

  let state = createInitialState();

  app.state = {
    get: function () {
      return state;
    },
    set: function (patch) {
      state = Object.assign({}, state, patch);
      return state;
    },
    resetAll: function () {
      state = createInitialState();
      return state;
    },
  };
})(window.BirthdayApp = window.BirthdayApp || {});
