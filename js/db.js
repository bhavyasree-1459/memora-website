(function (global) {
  var DB_NAME = 'memoraDB';
  var DB_VERSION = 1;
  var STORE_NAME = 'surprises';
  var RECORD_KEY = 'birthday';

  function openDb() {
    return new Promise(function (resolve, reject) {
      if (!global.indexedDB) {
        reject(new Error('IndexedDB unavailable'));
        return;
      }
      var settled = false;
      var timer = setTimeout(function () {
        if (!settled) {
          settled = true;
          reject(new Error('IndexedDB timeout'));
        }
      }, 350);

      try {
        var req = global.indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = function () {
          var db = req.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME);
          }
        };
        req.onsuccess = function () {
          if (settled) {
            req.result.close();
            return;
          }
          settled = true;
          clearTimeout(timer);
          resolve(req.result);
        };
        req.onerror = function () {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          reject(req.error || new Error('Failed to open IndexedDB'));
        };
        req.onblocked = function () {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          reject(new Error('IndexedDB blocked'));
        };
      } catch (err) {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          reject(err);
        }
      }
    });
  }

  function saveBirthdaySurprise(payload) {
    var stamped = {
      themeId: payload.themeId,
      name: payload.name,
      friendNames: payload.friendNames || null,
      mainMessage: payload.mainMessage,
      wishes: payload.wishes,
      wishPhotos: payload.wishPhotos || ['', '', ''],
      photoDataUrl: payload.photoDataUrl || '',
      updatedAt: Date.now(),
    };

    var fallbackCopy = {
      themeId: stamped.themeId,
      name: stamped.name,
      friendNames: stamped.friendNames,
      mainMessage: stamped.mainMessage,
      wishes: stamped.wishes,
      wishPhotos: ['', '', ''],
      photoDataUrl: '',
      updatedAt: stamped.updatedAt,
    };
    try {
      global.sessionStorage.setItem('memoraBirthdaySurprise', JSON.stringify(fallbackCopy));
    } catch (e) {}
    try {
      global.localStorage.setItem('memoraBirthdaySurprise', JSON.stringify(fallbackCopy));
    } catch (e2) {}

    return openDb()
      .then(function (db) {
        return new Promise(function (resolve, reject) {
          var tx = db.transaction(STORE_NAME, 'readwrite');
          var store = tx.objectStore(STORE_NAME);
          store.put(stamped, RECORD_KEY);
          tx.oncomplete = function () {
            db.close();
            resolve();
          };
          tx.onerror = function () {
            db.close();
            reject(tx.error || new Error('IndexedDB write failed'));
          };
        });
      })
      .catch(function () {
        try {
          global.sessionStorage.setItem('memoraBirthdaySurprise', JSON.stringify(stamped));
        } catch (err) {}
      });
  }

  function readWebStorageRecord() {
    var best = null;
    var keys = ['sessionStorage', 'localStorage'];
    for (var i = 0; i < keys.length; i++) {
      try {
        var raw = global[keys[i]].getItem('memoraBirthdaySurprise') || '';
        if (!raw) continue;
        var parsed = JSON.parse(raw);
        if (!best || (parsed.updatedAt || 0) > (best.updatedAt || 0)) {
          best = parsed;
        }
      } catch (e) {}
    }
    return best;
  }

  function loadBirthdaySurprise() {
    return openDb()
      .then(function (db) {
        return new Promise(function (resolve, reject) {
          var tx = db.transaction(STORE_NAME, 'readonly');
          var store = tx.objectStore(STORE_NAME);
          var req = store.get(RECORD_KEY);
          req.onsuccess = function () {
            db.close();
            resolve(req.result || null);
          };
          req.onerror = function () {
            db.close();
            reject(req.error);
          };
        });
      })
      .catch(function () {
        return null;
      })
      .then(function (idbRecord) {
        var webRecord = readWebStorageRecord();
        if (idbRecord && webRecord) {
          return (webRecord.updatedAt || 0) > (idbRecord.updatedAt || 0) ? webRecord : idbRecord;
        }
        return idbRecord || webRecord || null;
      });
  }

  global.MemoraStorage = {
    saveBirthdaySurprise: saveBirthdaySurprise,
    loadBirthdaySurprise: loadBirthdaySurprise,
  };
})(window);
