(function () {
  "use strict";

  var ctx = null;
  var muted = false;

  function ensureCtx() {
    if (muted) return null;
    try {
      if (!ctx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
      }
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    } catch (_) {
      return null;
    }
  }

  function playTone(opts) {
    var c = ensureCtx();
    if (!c) return;
    try {
      var now = c.currentTime + (opts.delay || 0);
      var dur = opts.dur || 0.08;
      var osc = c.createOscillator();
      var filter = c.createBiquadFilter();
      var gain = c.createGain();

      osc.type = opts.type || "triangle";
      osc.frequency.setValueAtTime(opts.freq || 280, now);
      if (opts.endFreq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, opts.endFreq), now + dur);
      }

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(opts.cutoff || 900, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(opts.peak || 0.06, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(filter).connect(gain).connect(c.destination);
      osc.start(now);
      osc.stop(now + dur + 0.03);
    } catch (_) {}
  }

  window.CaseAudio = {
    isMuted: function () { return muted; },
    toggleMute: function () { muted = !muted; return muted; },
    click: function () {
      playTone({ freq: 340, endFreq: 170, dur: 0.045, type: "triangle", peak: 0.045, cutoff: 750 });
    },
    jackSnap: function () {
      playTone({ freq: 220, endFreq: 95, dur: 0.06, type: "square", peak: 0.05, cutoff: 620 });
      playTone({ freq: 520, endFreq: 310, dur: 0.05, type: "triangle", peak: 0.04, cutoff: 900, delay: 0.035 });
    },
    lockSignal: function () {
      playTone({ freq: 146, endFreq: 140, dur: 0.32, type: "sawtooth", peak: 0.055, cutoff: 420 });
      playTone({ freq: 440, endFreq: 520, dur: 0.14, type: "sine", peak: 0.05, cutoff: 950, delay: 0.08 });
    },
    uvFound: function () {
      playTone({ freq: 390, endFreq: 540, dur: 0.12, type: "sine", peak: 0.05, cutoff: 1100 });
    },
    stamp: function () {
      playTone({ freq: 135, endFreq: 55, dur: 0.11, type: "triangle", peak: 0.08, cutoff: 380 });
      playTone({ freq: 310, endFreq: 420, dur: 0.13, type: "sine", peak: 0.045, cutoff: 850, delay: 0.07 });
    },
    buzzError: function () {
      playTone({ freq: 120, endFreq: 86, dur: 0.14, type: "sawtooth", peak: 0.045, cutoff: 320 });
    }
  };
})();
