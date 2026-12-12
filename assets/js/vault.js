(function () {
  "use strict";

  var SAVE_VERSION = 1;
  var KEY_MAIN = "caseboard_ds_save_v1";
  var KEY_BAK = "caseboard_ds_save_v1__bak";
  var KEY_META = "caseboard_ds_meta_v1";
  var IDB_NAME = "CaseboardDeadSwitchboardVault";
  var IDB_STORE = "kv";

  function crc16(str) {
    var crc = 0xffff;
    for (var i = 0; i < str.length; i++) {
      crc ^= str.charCodeAt(i);
      for (var j = 0; j < 8; j++) {
        crc = (crc & 1) ? ((crc >>> 1) ^ 0xa001) : (crc >>> 1);
      }
    }
    return ("0000" + (crc & 0xffff).toString(16)).slice(-4).toUpperCase();
  }

  function openIDB(cb) {
    try {
      if (!window.indexedDB) { cb(null); return; }
      var req = window.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = function () {
        var db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = function () { cb(req.result); };
      req.onerror = function () { cb(null); };
    } catch (_) {
      cb(null);
    }
  }

  function idbPut(key, value) {
    openIDB(function (db) {
      if (!db) return;
      try {
        var tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put(value, key);
      } catch (_) {}
    });
  }

  function idbGet(key, cb) {
    openIDB(function (db) {
      if (!db) { cb(null); return; }
      try {
        var tx = db.transaction(IDB_STORE, "readonly");
        var req = tx.objectStore(IDB_STORE).get(key);
        req.onsuccess = function () { cb(req.result || null); };
        req.onerror = function () { cb(null); };
      } catch (_) {
        cb(null);
      }
    });
  }

  function idbClearAll(cb) {
    openIDB(function (db) {
      if (!db) { if (cb) cb(); return; }
      try {
        var tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).clear();
        tx.oncomplete = function () { if (cb) cb(); };
        tx.onerror = function () { if (cb) cb(); };
      } catch (_) {
        if (cb) cb();
      }
    });
  }

  function safeParse(raw) {
    if (!raw || typeof raw !== "string") return null;
    try {
      var obj = JSON.parse(raw);
      if (obj && typeof obj === "object" && obj.version === SAVE_VERSION) {
        return obj;
      }
    } catch (_) {}
    return null;
  }

  function readLocal(key, bakKey) {
    try {
      var primary = safeParse(window.localStorage.getItem(key));
      if (primary) return primary;
      if (bakKey) {
        var backup = safeParse(window.localStorage.getItem(bakKey));
        if (backup) return backup;
      }
    } catch (_) {}
    return null;
  }

  function writeLocalAndIDB(key, bakKey, payload) {
    var data = Object.assign({}, payload, { version: SAVE_VERSION, savedAt: Date.now() });
    var raw = JSON.stringify(data);
    try {
      window.localStorage.setItem(key, raw);
      if (bakKey) window.localStorage.setItem(bakKey, raw);
    } catch (_) {}
    idbPut(key, raw);
    return data;
  }

  function requestPersistence() {
    try {
      if (navigator.storage && navigator.storage.persist) {
        navigator.storage.persist();
      }
    } catch (_) {}
  }

  window.CaseVault = {
    init: function (onHydrated) {
      requestPersistence();
      var main = readLocal(KEY_MAIN, KEY_BAK);
      var meta = readLocal(KEY_META, null);
      if (main && meta) {
        if (onHydrated) onHydrated({ main: main, meta: meta });
        return;
      }
      idbGet(KEY_MAIN, function (rawMain) {
        idbGet(KEY_META, function (rawMeta) {
          var hydratedMain = main || safeParse(rawMain);
          var hydratedMeta = meta || safeParse(rawMeta);
          if (!main && hydratedMain) {
            try {
              window.localStorage.setItem(KEY_MAIN, JSON.stringify(hydratedMain));
              window.localStorage.setItem(KEY_BAK, JSON.stringify(hydratedMain));
            } catch (_) {}
          }
          if (!meta && hydratedMeta) {
            try {
              window.localStorage.setItem(KEY_META, JSON.stringify(hydratedMeta));
            } catch (_) {}
          }
          if (onHydrated) onHydrated({ main: hydratedMain, meta: hydratedMeta });
        });
      });
    },

    loadMain: function () {
      return readLocal(KEY_MAIN, KEY_BAK);
    },

    saveMain: function (state) {
      if (!state || !state.activeRun) return null;
      return writeLocalAndIDB(KEY_MAIN, KEY_BAK, state);
    },

    loadMeta: function () {
      var m = readLocal(KEY_META, null);
      if (m) return m;
      return { version: SAVE_VERSION, unlockedEndings: [], reachedActs: [1], lang: null };
    },

    saveMeta: function (meta) {
      return writeLocalAndIDB(KEY_META, null, meta);
    },

    clearAll: function (cb) {
      try {
        window.localStorage.removeItem(KEY_MAIN);
        window.localStorage.removeItem(KEY_BAK);
        window.localStorage.removeItem(KEY_META);
      } catch (_) {}
      idbClearAll(cb);
    },

    encodeCode: function (main, meta) {
      var json = JSON.stringify({ v: SAVE_VERSION, m: main || null, t: meta || null });
      var b64 = window.btoa(unescape(encodeURIComponent(json)));
      return "CB01-" + crc16(b64) + "-" + b64;
    },

    decodeCode: function (code) {
      if (!code || typeof code !== "string") return null;
      var cleaned = code.trim();
      var parts = cleaned.split("-");
      if (parts.length < 3 || parts[0] !== "CB01") return null;
      var check = parts[1].toUpperCase();
      var b64 = parts.slice(2).join("-");
      if (crc16(b64) !== check) return null;
      try {
        var json = decodeURIComponent(escape(window.atob(b64)));
        var parsed = JSON.parse(json);
        if (!parsed || parsed.v !== SAVE_VERSION) return null;
        return { main: parsed.m || null, meta: parsed.t || null };
      } catch (_) {
        return null;
      }
    }
  };
})();
