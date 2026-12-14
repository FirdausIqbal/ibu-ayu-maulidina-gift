/**
 * scene5-letter.js
 * Scene 5: Kartu Ucapan per Paragraf Kertas + Modal Surat Lengkap.
 */
(function (app) {
  let sheetEl = null;
  let sheetNumEl = null;
  let sheetStampEl = null;
  let salutationEl = null;
  let bodyEl = null;
  let signatureEl = null;
  let nextBtn = null;
  let fullBtn = null;
  let continueBtn = null;

  let modalEl = null;
  let modalPaperEl = null;
  let modalBackdropEl = null;
  let modalCodeEl = null;
  let modalDateEl = null;
  let modalTitleEl = null;
  let modalSalutationEl = null;
  let modalParagraphsEl = null;
  let modalSignatureEl = null;
  let closeModalBtn = null;

  function padTwo(num) {
    return String(num).padStart(2, "0");
  }

  function renderActiveSheet(animateEnter) {
    const letter = app.data.scene5.letter;
    const paragraphs = letter.paragraphs;
    const total = paragraphs.length;
    const idx = Math.max(0, Math.min(total - 1, app.state.get().letterIndex));
    const isFirst = idx === 0;
    const isLast = idx === total - 1;
    const rotation = idx % 2 === 0 ? "-1deg" : "1deg";

    if (sheetEl) {
      sheetEl.style.setProperty("--sheet-rot", rotation);
      sheetEl.classList.remove("is-entering");
      if (animateEnter) {
        void sheetEl.offsetWidth;
        sheetEl.classList.add("is-entering");
      }
    }

    if (sheetNumEl) {
      sheetNumEl.textContent = "LEMBAR " + padTwo(idx + 1) + " / " + padTwo(total);
    }
    if (salutationEl) {
      salutationEl.textContent = letter.salutation;
      salutationEl.hidden = !isFirst;
    }
    if (bodyEl) {
      bodyEl.textContent = paragraphs[idx];
    }
    if (signatureEl) {
      signatureEl.textContent = letter.signature;
      signatureEl.style.whiteSpace = "pre-line";
      signatureEl.hidden = !isLast;
    }

    if (nextBtn) nextBtn.hidden = isLast;
    if (fullBtn) fullBtn.hidden = !isLast;
    if (continueBtn) continueBtn.hidden = !isLast;
  }

  function populateModalContent() {
    const data = app.data.scene5;
    const meta = app.data.archiveMeta;
    const letter = data.letter;

    if (modalCodeEl) modalCodeEl.textContent = meta.code;
    if (modalDateEl) modalDateEl.textContent = meta.dateStamp;
    if (modalTitleEl) modalTitleEl.textContent = data.modalTitle;
    if (modalSalutationEl) modalSalutationEl.textContent = letter.salutation;

    if (modalParagraphsEl) {
      modalParagraphsEl.innerHTML = "";
      letter.paragraphs.forEach(function (text) {
        const p = document.createElement("p");
        p.textContent = text;
        modalParagraphsEl.appendChild(p);
      });
    }

    if (modalSignatureEl) {
      modalSignatureEl.textContent = letter.signature;
      modalSignatureEl.style.whiteSpace = "pre-line";
    }
  }

  function openFullModal() {
    if (!modalEl) return;
    populateModalContent();
    app.state.set({ fullLetterOpen: true });
    modalEl.hidden = false;
    if (modalPaperEl) modalPaperEl.scrollTop = 0;
    if (closeModalBtn) closeModalBtn.focus();
  }

  function closeFullModal(restoreFocus) {
    if (!modalEl || modalEl.hidden) return;
    app.state.set({ fullLetterOpen: false });
    modalEl.hidden = true;
    if (restoreFocus && fullBtn && !fullBtn.hidden) {
      fullBtn.focus();
    }
  }

  function init() {
    const data = app.data.scene5;
    const sceneEl = document.querySelector('.scene[data-scene="5"]');

    sheetEl = document.getElementById("active-paper-sheet");
    sheetNumEl = document.getElementById("paper-sheet-num");
    sheetStampEl = document.getElementById("paper-sheet-stamp");
    salutationEl = document.getElementById("paper-salutation");
    bodyEl = document.getElementById("paper-body");
    signatureEl = document.getElementById("paper-signature");
    nextBtn = document.getElementById("letter-next-btn");
    fullBtn = document.getElementById("letter-full-btn");
    continueBtn = document.getElementById("letter-continue-btn");

    modalEl = document.getElementById("full-letter-modal");
    modalPaperEl = modalEl ? modalEl.querySelector(".letter-modal-paper") : null;
    modalBackdropEl = document.getElementById("letter-modal-backdrop");
    modalCodeEl = document.getElementById("modal-archive-code");
    modalDateEl = document.getElementById("modal-archive-date");
    modalTitleEl = document.getElementById("modal-letter-title");
    modalSalutationEl = document.getElementById("modal-salutation");
    modalParagraphsEl = document.getElementById("modal-paragraphs");
    modalSignatureEl = document.getElementById("modal-signature");
    closeModalBtn = document.getElementById("close-letter-modal-btn");

    const kickerEl = sceneEl ? sceneEl.querySelector(".archive-kicker") : null;
    const recipientEl = document.getElementById("scene5-recipient");
    if (kickerEl) kickerEl.textContent = data.kicker;
    if (recipientEl) recipientEl.textContent = data.titlePrefix + " " + app.data.recipientName;
    if (sheetStampEl) sheetStampEl.textContent = data.stampLabel;
    if (nextBtn) nextBtn.textContent = data.nextButton;
    if (fullBtn) fullBtn.textContent = data.fullButton;
    if (continueBtn) continueBtn.textContent = data.continueButton;
    if (closeModalBtn) closeModalBtn.textContent = data.closeModalButton;

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        const total = data.letter.paragraphs.length;
        const nextIdx = Math.min(total - 1, app.state.get().letterIndex + 1);
        app.state.set({ letterIndex: nextIdx });
        renderActiveSheet(true);
      });
    }

    if (fullBtn) {
      fullBtn.addEventListener("click", openFullModal);
    }

    if (continueBtn) {
      continueBtn.addEventListener("click", function () {
        app.goToScene(6);
      });
    }

    if (closeModalBtn) {
      closeModalBtn.addEventListener("click", function () {
        closeFullModal(true);
      });
    }

    if (modalBackdropEl) {
      modalBackdropEl.addEventListener("click", function () {
        closeFullModal(true);
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && app.state.get().fullLetterOpen) {
        closeFullModal(true);
      }
    });

    renderActiveSheet(false);
  }

  function onEnter() {
    renderActiveSheet(true);
  }

  function reset() {
    closeFullModal(false);
    renderActiveSheet(false);
  }

  app.scenes = app.scenes || {};
  app.scenes.scene5 = { init: init, onEnter: onEnter, reset: reset };
})(window.BirthdayApp = window.BirthdayApp || {});
