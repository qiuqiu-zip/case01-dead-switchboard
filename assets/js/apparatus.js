(function () {
  "use strict";

  window.CaseApparatus = {
    // 1. Reel-to-Reel Acoustic Tape Analyzer (Act 1)
    mountTapeAnalyzer: function (container, copy, initialSolved, onSolve) {
      var solved = Boolean(initialSolved);
      var pos = solved ? 18 : 6;
      var freq = solved ? 840 : 2800;

      container.innerHTML =
        '<div class="apparatus-head">' +
          '<div class="apparatus-title">' + copy.apparatusTitle + "</div>" +
          '<div class="apparatus-status ' + (solved ? "solved" : "") + '" id="app-status">' +
            (solved ? copy.apparatusSolved : copy.apparatusPending) +
          "</div>" +
        "</div>" +
        '<p class="apparatus-inst">' + copy.apparatusInst + "</p>" +
        '<canvas class="wave-canvas" id="tape-wave" width="720" height="118"></canvas>' +
        '<div class="deck-sliders">' +
          '<div class="slider-card">' +
            '<div class="slider-row"><span>' + copy.tapePosLabel + '</span><strong id="lbl-pos">00:06 / 00:30</strong></div>' +
            '<input type="range" id="rng-pos" min="0" max="30" step="1" value="' + pos + '" />' +
          "</div>" +
          '<div class="slider-card">' +
            '<div class="slider-row"><span>' + copy.filterLabel + '</span><strong id="lbl-freq">2800 Hz</strong></div>' +
            '<input type="range" id="rng-freq" min="200" max="4000" step="20" value="' + freq + '" />' +
          "</div>" +
        "</div>" +
        '<div class="signal-meter ' + (solved ? "locked" : "") + '" id="sig-meter">' +
          (solved ? copy.lockText : copy.unlockPrompt) +
        "</div>";

      var canvas = container.querySelector("#tape-wave");
      var ctx = canvas.getContext("2d");
      var rngPos = container.querySelector("#rng-pos");
      var rngFreq = container.querySelector("#rng-freq");
      var lblPos = container.querySelector("#lbl-pos");
      var lblFreq = container.querySelector("#lbl-freq");
      var meter = container.querySelector("#sig-meter");
      var statusEl = container.querySelector("#app-status");

      function drawWave() {
        var w = canvas.width;
        var h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        // Grid lines
        ctx.strokeStyle = "rgba(228, 168, 75, 0.12)";
        ctx.lineWidth = 1;
        for (var gx = 0; gx < w; gx += 48) {
          ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
        }
        ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke();

        var posDist = Math.abs(pos - 18);
        var freqDist = Math.abs(freq - 850);
        var clarity = Math.max(0, 1 - posDist / 7) * Math.max(0, 1 - freqDist / 900);
        var locked = pos >= 16 && pos <= 20 && freq >= 620 && freq <= 1120;

        ctx.beginPath();
        ctx.strokeStyle = locked || solved ? "#5ec29b" : "#e4a84b";
        ctx.lineWidth = locked || solved ? 2.4 : 1.7;
        for (var x = 0; x < w; x++) {
          var t = (x / w) * Math.PI * 10;
          var noiseAmp = (1 - clarity * 0.85) * 26 * (freq / 4000 + 0.25);
          var noise = Math.sin(x * 0.73 + pos * 2.1) * noiseAmp * 0.55 + Math.cos(x * 1.37 + freq * 0.01) * noiseAmp * 0.45;
          var foghorn = Math.sin(t * 0.65) * (12 + clarity * 28);
          var splice = (clarity > 0.45 && Math.abs(x - w * 0.62) < 6) ? (x % 2 === 0 ? 36 : -34) * clarity : 0;
          var y = h / 2 + foghorn + noise + splice;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        lblPos.textContent = "00:" + (pos < 10 ? "0" + pos : pos) + " / 00:30";
        lblFreq.textContent = freq + " Hz";

        if (locked && !solved) {
          solved = true;
          statusEl.textContent = copy.apparatusSolved;
          statusEl.classList.add("solved");
          meter.classList.add("locked");
          meter.textContent = copy.lockText;
          if (window.CaseAudio) window.CaseAudio.lockSignal();
          onSolve();
        }
      }

      function onInput() {
        pos = Number(rngPos.value);
        freq = Number(rngFreq.value);
        if (window.CaseAudio) window.CaseAudio.click();
        drawWave();
      }
      rngPos.addEventListener("input", onInput);
      rngFreq.addEventListener("input", onInput);
      drawWave();
    },

    // 2. Thermal Fax UV Light Inspection Table (Act 2)
    mountUVFaxTable: function (container, copy, initialFoundIds, onUpdate) {
      var found = {};
      (initialFoundIds || []).forEach(function (id) { found[id] = true; });
      var hotspots = [
        { id: "time", x: 0.74, y: 0.23, r: 0.14, uvText: "23:15 [ALTERED]" },
        { id: "oil", x: 0.80, y: 0.76, r: 0.14, uvText: "KEROSENE PRINT" },
        { id: "stamp", x: 0.25, y: 0.78, r: 0.15, uvText: "FORGED SEAL · 23:28" }
      ];
      var beam = { x: 0.5, y: 0.5, active: false };
      var solved = Object.keys(found).length >= 3;

      container.innerHTML =
        '<div class="apparatus-head">' +
          '<div class="apparatus-title">' + copy.apparatusTitle + "</div>" +
          '<div class="apparatus-status ' + (solved ? "solved" : "") + '" id="uv-status">' +
            (solved ? copy.apparatusSolved : Object.keys(found).length + " / 3") +
          "</div>" +
        "</div>" +
        '<p class="apparatus-inst">' + copy.apparatusInst + "</p>" +
        '<div class="uv-stage" id="uv-stage">' +
          '<canvas class="uv-canvas" id="uv-canvas" width="760" height="250"></canvas>' +
        "</div>" +
        '<div class="uv-clues" id="uv-clues"></div>';

      var canvas = container.querySelector("#uv-canvas");
      var ctx = canvas.getContext("2d");
      var cluesBox = container.querySelector("#uv-clues");
      var statusEl = container.querySelector("#uv-status");

      function renderChips() {
        cluesBox.innerHTML = copy.uvHotspots
          .map(function (h) {
            var ok = Boolean(found[h.id]);
            return '<div class="uv-clue-chip ' + (ok ? "found" : "") + '">' +
              (ok ? "✓ " + h.label : "? " + h.short) +
            "</div>";
          })
          .join("");
        var count = Object.keys(found).length;
        statusEl.textContent = count >= 3 ? copy.apparatusSolved : count + " / 3";
        if (count >= 3) statusEl.classList.add("solved");
      }

      function drawPaper() {
        var w = canvas.width;
        var h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        // Dark desk mat + curled thermal fax paper
        ctx.fillStyle = "#101622";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#d9ceb8";
        ctx.fillRect(28, 16, w - 56, h - 32);

        // Printed thermal fax lines (visible under normal light)
        ctx.fillStyle = "#2d2924";
        ctx.font = "bold 16px monospace";
        ctx.fillText("BLACKROCK HARBOR · THERMAL MANIFEST #89-1114", 48, 46);
        ctx.font = "13px monospace";
        ctx.fillText("VESSEL: MV NORTH STAR (TRAWLER)", 48, 76);
        ctx.fillText("DEPARTURE LOGGED:  00:30", 480, 66);
        ctx.fillText("CARGO BAY 2:  CRATE K-09 [MEDICAL / SEALED]", 48, 114);
        ctx.fillText("DISPATCH OFFICER:  A. VANCE", 48, 142);
        ctx.fillText("CLINIC CLEARANCE STAMP:  [DR. C. LIN]", 48, 198);
        ctx.fillStyle = "rgba(45,41,36,0.35)";
        ctx.fillRect(48, 86, w - 96, 1);
        ctx.fillRect(48, 158, w - 96, 1);

        // Dim ambient overlay so UV beam pops cleanly
        ctx.fillStyle = "rgba(7, 11, 20, 0.44)";
        ctx.fillRect(0, 0, w, h);

        // Draw already-discovered marks subtly + UV spotlight
        var bx = beam.x * w;
        var by = beam.y * h;
        var grad = ctx.createRadialGradient(bx, by, 10, bx, by, 108);
        grad.addColorStop(0, "rgba(96, 165, 250, 0.52)");
        grad.addColorStop(0.6, "rgba(59, 130, 246, 0.22)");
        grad.addColorStop(1, "rgba(59, 130, 246, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(bx, by, 108, 0, Math.PI * 2);
        ctx.fill();

        hotspots.forEach(function (hs) {
          var hx = hs.x * w;
          var hy = hs.y * h;
          var dist = Math.hypot((beam.x - hs.x), (beam.y - hs.y) * (h / w));
          var lit = dist < 0.14 || found[hs.id];
          if (lit) {
            ctx.save();
            ctx.strokeStyle = found[hs.id] ? "#60a5fa" : "#93c5fd";
            ctx.lineWidth = 2;
            ctx.strokeRect(hx - 76, hy - 18, 152, 34);
            ctx.fillStyle = "rgba(14, 30, 68, 0.85)";
            ctx.fillRect(hx - 76, hy - 18, 152, 34);
            ctx.fillStyle = "#93c5fd";
            ctx.font = "bold 12px monospace";
            ctx.fillText(hs.uvText, hx - 68, hy + 4);
            ctx.restore();
          }
        });
      }

      function handlePoint(clientX, clientY) {
        var rect = canvas.getBoundingClientRect();
        beam.x = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
        beam.y = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
        beam.active = true;

        var newlyFound = false;
        hotspots.forEach(function (hs) {
          var d = Math.hypot(beam.x - hs.x, (beam.y - hs.y) * 0.55);
          if (d < hs.r && !found[hs.id]) {
            found[hs.id] = true;
            newlyFound = true;
            if (window.CaseAudio) window.CaseAudio.uvFound();
          }
        });
        if (newlyFound) {
          renderChips();
          onUpdate(Object.keys(found));
        }
        drawPaper();
      }

      canvas.addEventListener("pointerdown", function (e) {
        try {
          if (canvas.setPointerCapture && e.pointerId) canvas.setPointerCapture(e.pointerId);
        } catch (_) {}
        handlePoint(e.clientX, e.clientY);
      });
      canvas.addEventListener("pointermove", function (e) {
        if (e.buttons > 0 || e.pointerType === "mouse") {
          handlePoint(e.clientX, e.clientY);
        }
      });

      renderChips();
      drawPaper();
    },

    // 3. Corkboard Crimson-String Contradiction Matcher (Act 3)
    mountCorkboard: function (container, copy, initialMatched, onUpdate) {
      var matched = {};
      (initialMatched || []).forEach(function (id) { matched[id] = true; });
      var selectedTestimony = null;

      function render() {
        var doneCount = Object.keys(matched).length;
        var allDone = doneCount >= copy.testimonies.length;

        container.innerHTML =
          '<div class="apparatus-head">' +
            '<div class="apparatus-title">' + copy.apparatusTitle + "</div>" +
            '<div class="apparatus-status ' + (allDone ? "solved" : "") + '">' +
              (allDone ? copy.apparatusSolved : doneCount + " / " + copy.testimonies.length) +
            "</div>" +
          "</div>" +
          '<p class="apparatus-inst">' + copy.apparatusInst + "</p>" +
          '<div class="cork-grid">' +
            '<div class="cork-col">' +
              '<div class="cork-col-title">' + copy.colLeft + "</div>" +
              copy.testimonies.map(function (t) {
                var cls = matched[t.id] ? "matched" : (selectedTestimony === t.id ? "selected" : "");
                return '<button type="button" class="pin-card ' + cls + '" data-t="' + t.id + '">' + t.text + "</button>";
              }).join("") +
            "</div>" +
            '<div class="cork-col">' +
              '<div class="cork-col-title">' + copy.colRight + "</div>" +
              copy.evidences.map(function (ev) {
                var cls = matched[ev.match] ? "matched" : "";
                return '<button type="button" class="pin-card ' + cls + '" data-e="' + ev.id + '">' + ev.text + "</button>";
              }).join("") +
            "</div>" +
          "</div>" +
          '<div class="match-log">' +
            copy.evidences.filter(function (ev) { return matched[ev.match]; }).map(function (ev) {
              return '<div class="match-item">✓ ' + ev.explain + "</div>";
            }).join("") +
          "</div>";

        container.querySelectorAll("[data-t]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var tid = btn.getAttribute("data-t");
            if (matched[tid]) return;
            selectedTestimony = tid;
            if (window.CaseAudio) window.CaseAudio.click();
            render();
          });
        });

        container.querySelectorAll("[data-e]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var eid = btn.getAttribute("data-e");
            var ev = copy.evidences.find(function (x) { return x.id === eid; });
            if (!ev || matched[ev.match]) return;
            if (!selectedTestimony) {
              if (window.CaseUI) window.CaseUI.toast(copy.apparatusInst);
              return;
            }
            if (ev.match === selectedTestimony) {
              matched[ev.match] = true;
              selectedTestimony = null;
              if (window.CaseAudio) window.CaseAudio.stamp();
              render();
              onUpdate(Object.keys(matched));
            } else {
              if (window.CaseAudio) window.CaseAudio.buzzError();
              if (window.CaseUI) window.CaseUI.toast(copy.mismatchToast);
            }
          });
        });
      }

      render();
    },

    // 4. 1989 Brass Patch-Cord Switchboard (Act 4 Climax)
    mountSwitchboard: function (container, copy, onCommit) {
      var plugged = [];
      var monitorOn = false;

      function render() {
        container.innerHTML =
          '<div class="apparatus-head">' +
            '<div class="apparatus-title">' + copy.apparatusTitle + "</div>" +
            '<div class="apparatus-status">' + plugged.length + " / 2</div>" +
          "</div>" +
          '<p class="apparatus-inst">' + copy.apparatusInst + "</p>" +
          '<div class="switchboard-panel">' +
            '<div class="jack-grid">' +
              copy.jacks.map(function (j) {
                var isPlugged = plugged.indexOf(j.id) !== -1;
                return '<button type="button" class="jack-btn ' + (isPlugged ? "plugged" : "") + '" data-jack="' + j.id + '">' +
                  '<div style="display:flex;align-items:center;gap:8px;"><span class="jack-socket"></span><span class="jack-code">' + j.code + "</span></div>" +
                  '<div class="jack-name">' + j.name + "</div>" +
                "</button>";
              }).join("") +
            "</div>" +
            '<label class="record-toggle">' +
              '<span>' + copy.monitorLabel + "</span>" +
              '<input type="checkbox" id="chk-monitor" ' + (monitorOn ? "checked" : "") + ' style="width:20px;height:20px;accent-color:#d94343;" />' +
            "</label>" +
            '<div style="margin-top:12px;">' +
              '<button type="button" class="btn-primary" id="btn-commit-patch" style="width:100%;">' + copy.commitBtn + "</button>" +
            "</div>" +
          "</div>";

        container.querySelectorAll("[data-jack]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var id = btn.getAttribute("data-jack");
            var idx = plugged.indexOf(id);
            if (idx !== -1) {
              plugged.splice(idx, 1);
            } else {
              if (plugged.length >= 2) plugged.shift();
              plugged.push(id);
            }
            if (window.CaseAudio) window.CaseAudio.jackSnap();
            render();
          });
        });

        container.querySelector("#chk-monitor").addEventListener("change", function (e) {
          monitorOn = Boolean(e.target.checked);
          if (window.CaseAudio) window.CaseAudio.click();
        });

        container.querySelector("#btn-commit-patch").addEventListener("click", function () {
          if (plugged.length < 2) {
            if (window.CaseAudio) window.CaseAudio.buzzError();
            if (window.CaseUI) window.CaseUI.toast(copy.needTwoToast);
            return;
          }
          if (window.CaseAudio) window.CaseAudio.stamp();
          onCommit(plugged.slice().sort(), monitorOn);
        });
      }

      render();
    }
  };
})();
