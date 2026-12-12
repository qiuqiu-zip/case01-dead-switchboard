(function () {
  "use strict";

  var appEl = null;
  var modalRoot = null;
  var toastBar = null;
  var toastTimer = null;

  var meta = { version: 1, unlockedEndings: [], reachedActs: [1], lang: null };
  var runState = null; // Main live shift state
  var sandboxState = null; // Physically isolated replay sandbox state
  var screen = "title"; // "title" | "play" | "ending"
  var activeEndingId = null;
  var clearArmed = false;

  function isSandbox() {
    return Boolean(sandboxState);
  }

  function currentState() {
    return sandboxState || runState;
  }

  function detectLang() {
    if (meta.lang === "en" || meta.lang === "zh") return meta.lang;
    var nav = (navigator.language || "en").toLowerCase();
    return nav.indexOf("zh") === 0 ? "zh" : "en";
  }

  function T() {
    return window.CaseStory[detectLang()];
  }

  function makeFreshRun(startAct) {
    var act = startAct || 1;
    return {
      activeRun: true,
      act: act,
      strategy: act > 1 ? "allied" : null,
      tapeSolved: act > 1,
      uvFound: act > 2 ? ["time", "oil", "stamp"] : [],
      deducedCorrectly: act > 2,
      protectedClara: act > 2,
      spottedMargin: act > 2,
      corkMatched: act > 3 ? ["t_owen", "t_call", "t_shed"] : [],
      lastReplyRef: null,
      endingId: null
    };
  }

  function persistIfMain() {
    if (!isSandbox() && runState && runState.activeRun && screen === "play") {
      window.CaseVault.saveMain(runState);
    }
    window.CaseVault.saveMeta(meta);
  }

  function markActReached(act) {
    if (meta.reachedActs.indexOf(act) === -1) {
      meta.reachedActs.push(act);
      meta.reachedActs.sort();
      window.CaseVault.saveMeta(meta);
    }
  }

  function unlockEnding(endingId) {
    if (meta.unlockedEndings.indexOf(endingId) === -1) {
      meta.unlockedEndings.push(endingId);
      window.CaseVault.saveMeta(meta);
    }
  }

  function showToast(msg) {
    if (!toastBar) return;
    toastBar.textContent = msg;
    toastBar.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastBar.classList.remove("show");
    }, 2600);
  }

  window.CaseUI = { toast: showToast };

  function closeModal() {
    clearArmed = false;
    if (modalRoot) modalRoot.innerHTML = "";
  }

  function openModal(title, bodyHtml, onMount) {
    modalRoot.innerHTML =
      '<div class="modal-overlay" id="modal-overlay">' +
        '<div class="modal-dialog" role="dialog" aria-modal="true">' +
          '<div class="modal-head">' +
            "<h3>" + title + "</h3>" +
            '<button type="button" class="icon-btn" id="modal-close">✕</button>' +
          "</div>" +
          '<div class="modal-body" id="modal-body">' + bodyHtml + "</div>" +
        "</div>" +
      "</div>";
    modalRoot.querySelector("#modal-close").addEventListener("click", closeModal);
    modalRoot.querySelector("#modal-overlay").addEventListener("click", function (e) {
      if (e.target.id === "modal-overlay") closeModal();
    });
    if (onMount) onMount(modalRoot.querySelector("#modal-body"));
  }

  function renderTopBar() {
    var t = T();
    var langNext = detectLang() === "zh" ? "EN" : "中文";
    var muteLabel = window.CaseAudio.isMuted() ? t.muteOn : t.muteOff;
    return (
      '<div class="desk-topbar">' +
        '<div class="desk-id">' +
          '<span class="live-bulb ' + (isSandbox() ? "sandbox" : "") + '"></span>' +
          '<span>' + t.title + "</span>" +
        "</div>" +
        '<div class="desk-controls">' +
          (screen === "play" ? '<button type="button" class="icon-btn accent" id="btn-hint">' + t.hintBtn + "</button>" : "") +
          '<button type="button" class="icon-btn" id="btn-dossier">' + t.dossierBtn + " (" + meta.unlockedEndings.length + "/4)</button>" +
          '<button type="button" class="icon-btn" id="btn-vault">' + t.vaultBtn + "</button>" +
          '<button type="button" class="icon-btn" id="btn-mute">' + muteLabel + "</button>" +
          '<button type="button" class="icon-btn" id="btn-lang">' + langNext + "</button>" +
          (screen !== "title" ? '<button type="button" class="icon-btn" id="btn-home">⌂</button>' : "") +
        "</div>" +
      "</div>" +
      (isSandbox()
        ? '<div class="desk-topbar" style="border-color:rgba(96,165,250,0.45);background:rgba(16,32,58,0.9);">' +
            '<span style="font-size:12px;color:#bfdbfe;font-weight:700;">' + t.sandboxBanner + "</span>" +
            '<button type="button" class="icon-btn" id="btn-exit-sandbox">' + t.exitSandbox + "</button>" +
          "</div>"
        : "")
    );
  }

  function bindTopBar() {
    var langBtn = appEl.querySelector("#btn-lang");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        meta.lang = detectLang() === "zh" ? "en" : "zh";
        window.CaseVault.saveMeta(meta);
        if (window.CaseAudio) window.CaseAudio.click();
        render(true);
      });
    }
    var muteBtn = appEl.querySelector("#btn-mute");
    if (muteBtn) {
      muteBtn.addEventListener("click", function () {
        window.CaseAudio.toggleMute();
        render(true);
      });
    }
    var homeBtn = appEl.querySelector("#btn-home");
    if (homeBtn) {
      homeBtn.addEventListener("click", function () {
        sandboxState = null;
        screen = "title";
        render(false);
      });
    }
    var exitSb = appEl.querySelector("#btn-exit-sandbox");
    if (exitSb) {
      exitSb.addEventListener("click", function () {
        sandboxState = null;
        screen = runState && runState.activeRun ? "play" : "title";
        render(false);
      });
    }
    var hintBtn = appEl.querySelector("#btn-hint");
    if (hintBtn) {
      hintBtn.addEventListener("click", function () {
        var st = currentState();
        var t = T();
        if (window.CaseAudio) window.CaseAudio.click();
        openModal(t.hintBtn, "<p>" + t.hints[st.act] + "</p>");
      });
    }
    var dosBtn = appEl.querySelector("#btn-dossier");
    if (dosBtn) {
      dosBtn.addEventListener("click", openDossierModal);
    }
    var vaultBtn = appEl.querySelector("#btn-vault");
    if (vaultBtn) {
      vaultBtn.addEventListener("click", openVaultModal);
    }
  }

  function openDossierModal() {
    var t = T();
    var keys = ["true_dawn", "hidden_fourth", "sealed_harbor", "dead_line"];
    var listHtml = keys.map(function (k, idx) {
      var unlocked = meta.unlockedEndings.indexOf(k) !== -1;
      if (!unlocked) {
        return '<div class="dossier-item"><strong>#' + (idx + 1) + " · ???</strong><div style=\"color:var(--muted);font-size:12px;margin-top:4px;\">" +
          (detectLang() === "zh" ? "尚未达成，档案封存中。" : "Locked — discover this outcome naturally during your shift.") +
        "</div></div>";
      }
      var e = t.endings[k];
      return '<div class="dossier-item unlocked"><strong>' + e.code + " — " + e.title + '</strong><div style="color:#c8f3e1;font-size:12.5px;margin-top:4px;">' + e.summary + "</div></div>";
    }).join("");
    openModal(t.dossierTitle, "<p>" + t.dossierEmpty + '</p><div class="dossier-list">' + listHtml + "</div>");
  }

  function openReplayModal() {
    var t = T();
    var btns = [1, 2, 3, 4].map(function (n) {
      var ok = meta.reachedActs.indexOf(n) !== -1;
      return '<button type="button" class="choice-btn" data-sb-act="' + n + '" ' + (ok ? "" : "disabled") + ">" +
        t.actNames[n] + (ok ? "" : (detectLang() === "zh" ? "（主线到达后解锁）" : " (Reach in main shift to unlock)")) +
      "</button>";
    }).join("");
    openModal(t.replayTitle, "<p>" + t.replayDesc + '</p><div class="choices-box">' + btns + "</div>", function (body) {
      body.querySelectorAll("[data-sb-act]").forEach(function (b) {
        b.addEventListener("click", function () {
          var actNum = Number(b.getAttribute("data-sb-act"));
          sandboxState = makeFreshRun(actNum);
          screen = "play";
          closeModal();
          render(false);
        });
      });
    });
  }

  function openVaultModal() {
    var t = T();
    var code = window.CaseVault.encodeCode(runState, meta);
    var html =
      "<p>" + t.vaultDesc + "</p>" +
      '<textarea id="vault-code-out" readonly>' + code + "</textarea>" +
      '<div class="hero-actions" style="margin-top:10px;margin-bottom:14px;">' +
        '<button type="button" class="btn-secondary" id="btn-copy-code">' + t.copyCode + "</button>" +
      "</div>" +
      '<textarea id="vault-code-in" placeholder="CB01-..."></textarea>' +
      '<div class="hero-actions" style="margin-top:10px;">' +
        '<button type="button" class="btn-secondary" id="btn-import-code">' + t.importCode + "</button>" +
        '<button type="button" class="btn-secondary" id="btn-clear-all" style="border-color:rgba(217,67,67,0.5);color:#fca5a5;">' + t.clearSave + "</button>" +
      "</div>";
    openModal(t.vaultTitle, html, function (body) {
      body.querySelector("#btn-copy-code").addEventListener("click", function () {
        var ta = body.querySelector("#vault-code-out");
        ta.select();
        try { navigator.clipboard && navigator.clipboard.writeText(ta.value); } catch (_) {}
        showToast(t.savedToast);
      });
      body.querySelector("#btn-import-code").addEventListener("click", function () {
        var raw = body.querySelector("#vault-code-in").value;
        var dec = window.CaseVault.decodeCode(raw);
        if (!dec) {
          showToast(detectLang() === "zh" ? "存档码校验失败，请确认完整粘贴。" : "Invalid or corrupted save code.");
          return;
        }
        if (dec.meta) {
          meta = Object.assign({ version: 1, unlockedEndings: [], reachedActs: [1], lang: meta.lang }, dec.meta);
          window.CaseVault.saveMeta(meta);
        }
        if (dec.main && dec.main.activeRun) {
          runState = dec.main;
          window.CaseVault.saveMain(runState);
        }
        closeModal();
        showToast(t.savedToast);
        render(false);
      });
      var clearBtn = body.querySelector("#btn-clear-all");
      clearBtn.addEventListener("click", function () {
        if (!clearArmed) {
          clearArmed = true;
          clearBtn.textContent = t.clearConfirm;
          return;
        }
        window.CaseVault.clearAll(function () {
          runState = null;
          sandboxState = null;
          meta = { version: 1, unlockedEndings: [], reachedActs: [1], lang: meta.lang };
          screen = "title";
          closeModal();
          render(false);
        });
      });
    });
  }

  function resolveEnding(st, pair, monitorOn) {
    var key = pair.join("+");
    // 4 naturally reachable endings based on real player actions & cord patch!
    if (key === "line3+line4" && monitorOn && (st.spottedMargin || st.strategy === "allied")) {
      return "hidden_fourth";
    }
    if (key === "line1+line4" && monitorOn) {
      return "true_dawn";
    }
    if ((key === "line1+line3") || (st.strategy === "direct" && !monitorOn && key.indexOf("line1") !== -1)) {
      return "dead_line";
    }
    return "sealed_harbor";
  }

  function renderTitle() {
    var t = T();
    var hasResume = Boolean(runState && runState.activeRun);
    appEl.innerHTML =
      '<div class="stage-wrap">' +
        renderTopBar() +
        '<section class="title-hero">' +
          '<div class="studio-stamp">' + t.studio + "</div>" +
          '<h1 class="hero-title">' + t.title + "</h1>" +
          '<div style="font-size:13px;color:var(--brass);margin-bottom:10px;font-weight:700;">' + t.subtitle + "</div>" +
          '<p class="hero-hook">' + t.hook + "</p>" +
          '<div class="hero-actions">' +
            (hasResume ? '<button type="button" class="btn-primary" id="btn-resume">' + t.continueRun + " (Act " + runState.act + ")</button>" : "") +
            '<button type="button" class="' + (hasResume ? "btn-secondary" : "btn-primary") + '" id="btn-start">' + t.startNew + "</button>" +
            '<button type="button" class="btn-secondary" id="btn-replay">' + t.replayBtn + "</button>" +
          "</div>" +
          '<div class="compliance-strip">' +
            '<span class="age-badge">' + t.ageRating + "</span>" +
            "<span>" + t.offlineNotice + "</span>" +
            '<button type="button" class="icon-btn" id="btn-privacy" style="min-height:28px;padding:3px 9px;">' + t.privacyBtn + "</button>" +
          "</div>" +
        "</section>" +
      "</div>";

    bindTopBar();
    var resumeBtn = appEl.querySelector("#btn-resume");
    if (resumeBtn) {
      resumeBtn.addEventListener("click", function () {
        sandboxState = null;
        screen = "play";
        if (window.CaseAudio) window.CaseAudio.jackSnap();
        render(false);
      });
    }
    appEl.querySelector("#btn-start").addEventListener("click", function () {
      sandboxState = null;
      runState = makeFreshRun(1);
      markActReached(1);
      screen = "play";
      persistIfMain();
      if (window.CaseAudio) window.CaseAudio.jackSnap();
      render(false);
    });
    appEl.querySelector("#btn-replay").addEventListener("click", openReplayModal);
    appEl.querySelector("#btn-privacy").addEventListener("click", function () {
      openModal(t.privacyTitle, "<p>" + t.privacyBody + "</p>");
    });
  }

  function renderPlay(preserveScroll) {
    var prevScroll = preserveScroll ? appEl.scrollTop : 0;
    var t = T();
    var st = currentState();
    var actData = t.acts[st.act];
    var beats = actData.beats;
    if (st.act === 2 && actData.beatsByStrategy) {
      beats = actData.beatsByStrategy[st.strategy || "covert"] || actData.beatsByStrategy.covert;
    }

    var beatsHtml = beats.map(function (b) {
      return '<div class="beat-card ' + (b.caller ? "caller" : "") + '">' +
        '<div class="beat-speaker">' + b.speaker + "</div>" +
        "<div>" + b.text + "</div>" +
      "</div>";
    }).join("");

    var replyText = "";
    if (st.lastReplyRef && t.acts[st.lastReplyRef.act] && t.acts[st.lastReplyRef.act].choices) {
      var prevChoice = t.acts[st.lastReplyRef.act].choices.find(function (x) { return x.id === st.lastReplyRef.choiceId; });
      if (prevChoice) replyText = prevChoice.reply;
    }
    var replyHtml = replyText
      ? '<div class="beat-card" style="border-left-color:var(--sage);margin-top:10px;">' +
          '<div class="beat-speaker" style="color:var(--sage);">' + (detectLang() === "zh" ? "上一幕进展回执" : "SHIFT LOG UPDATE") + "</div>" +
          "<div>" + replyText + "</div>" +
        "</div>"
      : "";

    var choicesHtml = "";
    if (st.act === 1 || st.act === 2) {
      var ready = st.act === 1 ? st.tapeSolved : st.uvFound.length >= 3;
      choicesHtml =
        (actData.deductionPrompt ? '<p style="margin:14px 0 6px;font-weight:700;color:#fff6e5;">' + actData.deductionPrompt + "</p>" : "") +
        '<div class="choices-box">' +
          actData.choices.map(function (c, idx) {
            return '<button type="button" class="choice-btn" data-choice="' + idx + '" ' + (ready ? "" : 'data-locked="1"') + ">" + c.text + "</button>";
          }).join("") +
        "</div>";
    } else if (st.act === 3) {
      var boardReady = st.corkMatched.length >= 3;
      choicesHtml =
        '<div style="margin-top:16px;">' +
          '<button type="button" class="btn-primary" id="btn-act3-next" style="width:100%;" ' + (boardReady ? "" : 'data-locked="1"') + ">" + actData.continueBtn + "</button>" +
        "</div>";
    }

    appEl.innerHTML =
      '<div class="stage-wrap">' +
        renderTopBar() +
        '<section class="scene-stage">' +
          '<div class="act-meta">' +
            '<span class="act-tag">' + t.actLabels[st.act] + "</span>" +
            '<span class="clock-chip">NOV 14, 1989 · ' + actData.clock + "</span>" +
          "</div>" +
          '<h1 class="scene-heading">' + actData.heading + "</h1>" +
          replyHtml +
          '<div class="story-beats">' + beatsHtml + "</div>" +
          '<div class="apparatus-box" id="apparatus-mount"></div>' +
          choicesHtml +
        "</section>" +
      "</div>";

    bindTopBar();

    var mount = appEl.querySelector("#apparatus-mount");
    if (st.act === 1) {
      window.CaseApparatus.mountTapeAnalyzer(mount, actData, st.tapeSolved, function () {
        st.tapeSolved = true;
        persistIfMain();
        renderPlay(true);
      });
    } else if (st.act === 2) {
      window.CaseApparatus.mountUVFaxTable(mount, actData, st.uvFound, function (foundIds) {
        st.uvFound = foundIds;
        persistIfMain();
        if (foundIds.length >= 3) {
          renderPlay(true);
        }
      });
    } else if (st.act === 3) {
      window.CaseApparatus.mountCorkboard(mount, actData, st.corkMatched, function (matchedIds) {
        st.corkMatched = matchedIds;
        persistIfMain();
        if (matchedIds.length >= 3) {
          renderPlay(true);
        }
      });
    } else if (st.act === 4) {
      window.CaseApparatus.mountSwitchboard(mount, actData, function (pair, monitorOn) {
        var eid = resolveEnding(st, pair, monitorOn);
        st.endingId = eid;
        activeEndingId = eid;
        unlockEnding(eid);
        if (!isSandbox()) {
          runState.activeRun = false;
          window.CaseVault.saveMeta(meta);
        }
        screen = "ending";
        render(false);
      });
    }

    appEl.querySelectorAll("[data-choice]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.getAttribute("data-locked") === "1") {
          if (window.CaseAudio) window.CaseAudio.buzzError();
          showToast(t.lockedToast);
          return;
        }
        var idx = Number(btn.getAttribute("data-choice"));
        var choice = actData.choices[idx];
        if (!choice) return;
        if (window.CaseAudio) window.CaseAudio.click();
        Object.assign(st, choice.effect);
        st.lastReplyRef = { act: st.act, choiceId: choice.id };
        st.act = st.act + 1;
        if (!isSandbox()) markActReached(st.act);
        persistIfMain();
        render(false);
      });
    });

    var act3Next = appEl.querySelector("#btn-act3-next");
    if (act3Next) {
      act3Next.addEventListener("click", function () {
        if (act3Next.getAttribute("data-locked") === "1") {
          if (window.CaseAudio) window.CaseAudio.buzzError();
          showToast(t.lockedToast);
          return;
        }
        if (window.CaseAudio) window.CaseAudio.jackSnap();
        st.lastReplyRef = null;
        st.act = 4;
        if (!isSandbox()) markActReached(4);
        persistIfMain();
        render(false);
      });
    }

    appEl.scrollTop = preserveScroll ? prevScroll : 0;
  }

  function renderEnding() {
    var t = T();
    var e = t.endings[activeEndingId || "sealed_harbor"];
    appEl.innerHTML =
      '<div class="stage-wrap">' +
        renderTopBar() +
        '<section class="ending-card">' +
          '<span class="ending-badge ' + e.badgeClass + '">' + e.code + "</span>" +
          '<h1 class="hero-title" style="margin-top:12px;">' + e.title + "</h1>" +
          '<p style="color:var(--brass);font-weight:700;">' + e.summary + "</p>" +
          '<div class="story-beats" style="margin:14px 0 20px;">' +
            e.epilogue.map(function (p) {
              return '<div class="beat-card">' + p + "</div>";
            }).join("") +
          "</div>" +
          '<div class="hero-actions">' +
            '<button type="button" class="btn-primary" id="btn-try-other">' + t.replayBtn + "</button>" +
            '<button type="button" class="btn-secondary" id="btn-end-dossier">' + t.dossierBtn + " (" + meta.unlockedEndings.length + "/4)</button>" +
            '<button type="button" class="btn-secondary" id="btn-end-new">' + t.startNew + "</button>" +
          "</div>" +
        "</section>" +
      "</div>";

    bindTopBar();
    appEl.querySelector("#btn-try-other").addEventListener("click", openReplayModal);
    appEl.querySelector("#btn-end-dossier").addEventListener("click", openDossierModal);
    appEl.querySelector("#btn-end-new").addEventListener("click", function () {
      sandboxState = null;
      runState = makeFreshRun(1);
      screen = "play";
      persistIfMain();
      render(false);
    });
    appEl.scrollTop = 0;
  }

  function render(preserveScroll) {
    if (screen === "title") renderTitle();
    else if (screen === "play") renderPlay(Boolean(preserveScroll));
    else if (screen === "ending") renderEnding();
  }

  // Localized same-point touch ghost-click guard (<22px radius only, NEVER blocks rapid taps on different buttons)
  var lastTouch = { x: -999, y: -999, t: 0, el: null };
  document.addEventListener("touchend", function (e) {
    var pt = e.changedTouches && e.changedTouches[0];
    if (!pt) return;
    lastTouch = { x: pt.clientX, y: pt.clientY, t: Date.now(), el: e.target };
  }, { passive: true });

  document.addEventListener("click", function (e) {
    if (e.isTrusted && Date.now() - lastTouch.t < 320 && lastTouch.el === e.target) {
      var dist = Math.hypot(e.clientX - lastTouch.x, e.clientY - lastTouch.y);
      if (dist < 22) {
        // Native click matches touch; keep normal single dispatch
        lastTouch.t = 0;
      }
    }
  }, true);

  // Safe background auto-save guard (NEVER overwrites save from Title screen or Sandbox)
  function onHide() {
    if (!isSandbox() && screen === "play" && runState && runState.activeRun) {
      window.CaseVault.saveMain(runState);
    }
  }
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") onHide();
  });
  window.addEventListener("pagehide", onHide);

  document.addEventListener("DOMContentLoaded", function () {
    appEl = document.getElementById("app");
    modalRoot = document.getElementById("modal-root");
    toastBar = document.getElementById("toast-bar");

    window.CaseVault.init(function (hydrated) {
      if (hydrated && hydrated.meta) {
        meta = Object.assign({ version: 1, unlockedEndings: [], reachedActs: [1], lang: null }, hydrated.meta);
      }
      if (hydrated && hydrated.main && hydrated.main.activeRun) {
        runState = hydrated.main;
      }
      render(false);
    });
  });
})();
