/*
 * Hidden notes for Crista on the People page.
 * Clicking a person's years opens their message, after a passphrase.
 * The notes in /assets/n/ are encrypted (AES-256-GCM, key from PBKDF2-SHA256);
 * they are built by _scripts/build-notes.py.
 */
(function () {
  "use strict";
  if (!window.crypto || !crypto.subtle || !window.fetch) return;

  var base = (document.currentScript && document.currentScript.getAttribute("data-base")) || "";
  var dir = base + "/assets/n/";
  var index = null, key = null, keyTime = 0, overlay = null, videoUrl = null;
  var enc = new TextEncoder(), dec = new TextDecoder();

  function b64(s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); }
  function hex(buf) {
    return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
  }
  function slugify(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function decrypt(k, bytes) {
    return crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes.slice(0, 12) }, k, bytes.slice(12));
  }
  // Remember the passphrase on this device for at most 24 hours, then ask again.
  var KEEP_MS = 24 * 60 * 60 * 1000, STORE_KEY = "mondego-notes";
  function store(get, val) {
    try {
      sessionStorage.removeItem(STORE_KEY); // older versions kept it here
      if (get) {
        var s = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
        if (s && s.p && Date.now() - s.t < KEEP_MS) return s.p;
        localStorage.removeItem(STORE_KEY);
        return null;
      }
      localStorage.setItem(STORE_KEY, JSON.stringify({ p: val, t: Date.now() }));
    } catch (e) { /* storage unavailable: ask again next time */ }
    return null;
  }

  function deriveKey(pass) {
    return crypto.subtle.importKey("raw", enc.encode(pass), "PBKDF2", false, ["deriveKey"]).then(function (m) {
      return crypto.subtle.deriveKey(
        { name: "PBKDF2", salt: b64(index.salt), iterations: index.iter, hash: "SHA-256" },
        m, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    }).then(function (k) {
      return decrypt(k, b64(index.check)).then(function () { return k; });
    });
  }

  function fetchBytes(file) {
    return fetch(dir + file).then(function (r) {
      if (!r.ok) throw new Error("fetch failed");
      return r.arrayBuffer();
    }).then(function (b) { return new Uint8Array(b); });
  }

  /* ---------- modal ---------- */
  function close() {
    if (!overlay) return;
    overlay.remove();
    overlay = null;
    document.body.classList.remove("note-open");
    if (videoUrl) { URL.revokeObjectURL(videoUrl); videoUrl = null; }
  }
  function open(label) {
    close();
    overlay = el("div", "note-overlay");
    var box = el("div", "note-box");
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", label);
    var x = el("button", "note-close", "×");
    x.type = "button";
    x.setAttribute("aria-label", "Close");
    x.onclick = close;
    box.appendChild(x);
    overlay.appendChild(box);
    overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
    document.body.appendChild(overlay);
    document.body.classList.add("note-open");
    return box;
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });

  function askPassphrase() {
    return new Promise(function (resolve) {
      var box = open("Passphrase");
      var form = el("form", "note-pass");
      form.appendChild(el("p", "note-pass-label", "This note is private. Enter the passphrase."));
      var input = el("input");
      input.type = "password";
      input.autocomplete = "off";
      input.setAttribute("aria-label", "Passphrase");
      var btn = el("button", null, "Open");
      btn.type = "submit";
      var msg = el("p", "note-pass-error");
      var row = el("div", "note-pass-row");
      row.appendChild(input);
      row.appendChild(btn);
      form.appendChild(row);
      form.appendChild(msg);
      box.appendChild(form);
      input.focus();
      form.onsubmit = function (e) {
        e.preventDefault();
        var pass = input.value.trim();
        if (!pass) return;
        btn.disabled = true;
        msg.textContent = "Unlocking…";
        deriveKey(pass).then(function (k) {
          store(false, pass);
          resolve(k);
        }, function () {
          btn.disabled = false;
          msg.textContent = "That passphrase doesn’t match.";
          input.select();
        });
      };
    });
  }

  function getKey() {
    if (key && Date.now() - keyTime < KEEP_MS) return Promise.resolve(key);
    key = null;
    var saved = store(true);
    var p = saved ? deriveKey(saved).catch(function () { return askPassphrase(); }) : askPassphrase();
    return p.then(function (k) { key = k; keyTime = Date.now(); return k; });
  }

  function show(id, years) {
    getKey().then(function (k) {
      var box = open("Note");
      var loading = el("p", "note-loading", "Opening…");
      box.appendChild(loading);
      return fetchBytes(id + ".bin").then(function (b) { return decrypt(k, b); }).then(function (plain) {
        var note = JSON.parse(dec.decode(plain));
        loading.remove();
        box.setAttribute("aria-label", "Note from " + note.name);
        var head = el("header", "note-head");
        head.appendChild(el("h3", "note-name", note.name));
        if (years) head.appendChild(el("div", "note-years", years));
        box.appendChild(head);

        var body = el("div", "note-body");
        note.paragraphs.forEach(function (t) { body.appendChild(el("p", null, t)); });
        box.appendChild(body);

        if (note.video) {
          var v = el("video", "note-video");
          v.controls = true;
          v.playsInline = true;
          v.preload = "metadata";
          var vl = el("p", "note-loading", "Loading video…");
          box.appendChild(vl);
          fetchBytes(note.video.file).then(function (b) { return decrypt(k, b); }).then(function (vb) {
            if (!overlay || !box.isConnected) return;
            videoUrl = URL.createObjectURL(new Blob([vb], { type: note.video.type }));
            v.src = videoUrl;
            vl.replaceWith(v);
          }, function () { vl.textContent = "The video couldn’t be loaded."; });
        }

        if (note.photos && note.photos.length) {
          var grid = el("div", "note-photos" + (note.photos.length === 1 ? " note-photos-one" : ""));
          note.photos.forEach(function (p) {
            var fig = el("figure");
            var img = el("img");
            img.src = p.src;
            img.alt = p.caption || "Photo from " + note.name;
            img.onclick = function () { fig.classList.toggle("note-zoom"); };
            fig.appendChild(img);
            if (p.caption) fig.appendChild(el("figcaption", null, p.caption));
            grid.appendChild(fig);
          });
          box.appendChild(grid);
        }
        box.focus();
      }, function () {
        loading.textContent = "This note couldn’t be opened.";
      });
    });
  }

  /* ---------- hidden entrance: the years line on each person card ---------- */
  fetch(dir + "index.json").then(function (r) { return r.ok ? r.json() : null; }).then(function (idx) {
    if (!idx || !idx.ids) return;
    index = idx;
    var ids = {};
    idx.ids.forEach(function (i) { ids[i] = true; });
    Array.prototype.forEach.call(document.querySelectorAll(".person"), function (card) {
      var nameEl = card.querySelector(".person-name"), yearsEl = card.querySelector(".person-years");
      if (!nameEl || !yearsEl) return;
      crypto.subtle.digest("SHA-256", enc.encode(idx.salt + ":" + slugify(nameEl.textContent.trim()))).then(function (h) {
        var id = hex(h).slice(0, 20);
        if (!ids[id]) return;
        yearsEl.classList.add("has-note");
        yearsEl.setAttribute("tabindex", "0");
        yearsEl.setAttribute("role", "button");
        var go = function () { show(id, yearsEl.textContent.trim()); };
        yearsEl.addEventListener("click", go);
        yearsEl.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); }
        });
      });
    });
  }).catch(function () {});
})();
