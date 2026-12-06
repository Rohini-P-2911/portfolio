// Owner tools, project filters, certificates, resume upload, colour themes, 3D cursor.
(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const html = h => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstChild; };
  const SD = window.SITE_DATA || {};
  const body = document.body;

  /* ---------- storage (IndexedDB, browser only) ---------- */
  let dbp;
  try { dbp = new Promise((ok, no) => { const r = indexedDB.open("rohini-portfolio", 1); r.onupgradeneeded = () => r.result.createObjectStore("kv"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); }
  catch (e) { dbp = Promise.reject(e); }
  const tx = (m, f) => dbp.then(d => new Promise((ok, no) => { const t = d.transaction("kv", m), q = f(t.objectStore("kv")); t.oncomplete = () => ok(q.result); t.onerror = () => no(t.error); }));
  const get = k => tx("readonly", s => s.get(k)).catch(() => undefined);
  const save = async (k, v) => { try { await tx("readwrite", s => s.put(v, k)); } catch (e) { toast("Could not save – browser storage blocked or full"); } };
  const remove = k => tx("readwrite", s => s.delete(k)).catch(() => {});
  const clearAll = () => tx("readwrite", s => s.clear()).catch(() => {});

  const toastEl = html('<div class="toast"></div>'); body.appendChild(toastEl);
  let tt; function toast(m) { toastEl.textContent = m; toastEl.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove("show"), 2400); }
  const readFile = (file, max) => new Promise(res => {
    const fr = new FileReader();
    fr.onload = () => {
      if (!file.type.startsWith("image/") || !max) return res(fr.result);
      const i = new Image();
      i.onload = () => { const k = Math.min(1, max / Math.max(i.width, i.height)), c = document.createElement("canvas"); c.width = i.width * k; c.height = i.height * k; c.getContext("2d").drawImage(i, 0, 0, c.width, c.height); res(c.toDataURL("image/jpeg", .86)); };
      i.onerror = () => res(fr.result); i.src = fr.result;
    };
    fr.readAsDataURL(file);
  });
  const download = (name, href) => { const a = document.createElement("a"); a.href = href; a.download = name; document.body.appendChild(a); a.click(); a.remove(); };
  const fileBtn = (label, accept, onFile, multiple) => {
    const l = html(`<label class="mini">${label}<input type="file" accept="${accept}" hidden ${multiple ? "multiple" : ""}></label>`);
    l.querySelector("input").addEventListener("change", e => { const f = [...e.target.files]; e.target.value = ""; if (f.length) onFile(multiple ? f : f[0]); });
    return l;
  };

  /* ---------- editable scores (education) ---------- */
  const editables = $$("[data-edit]");
  let eduSaved = {}; try { eduSaved = JSON.parse(localStorage.getItem("rohini-edu") || "{}"); } catch (e) {}
  const eduNow = () => Object.fromEntries(editables.map(n => [n.dataset.edit, n.textContent.trim()]));
  editables.forEach(n => {
    const v = eduSaved[n.dataset.edit] || (SD.edu || {})[n.dataset.edit]; if (v) n.textContent = v;
    n.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); n.blur(); } });
    n.addEventListener("blur", () => { localStorage.setItem("rohini-edu", JSON.stringify(eduNow())); toast("Saved"); });
  });
  const syncEdit = on => editables.forEach(n => n.contentEditable = on ? "true" : "false");

  /* ---------- LinkedIn / GitHub / email ---------- */
  let social = Object.assign({ linkedin: "", github: "", email: "" }, SD.social || {});
  try { Object.assign(social, JSON.parse(localStorage.getItem("rohini-social") || "{}")); } catch (e) {}
  const applySocial = () => {
    $$("[data-social]").forEach(a => { const u = social[a.dataset.social]; a.href = u || "#"; if (u) { a.target = "_blank"; a.rel = "noopener"; } else { a.removeAttribute("target"); } });
    const hello = $("#sayHello");
    if (social.email) { hello.href = "mailto:" + social.email + "?subject=" + encodeURIComponent("Hello Rohini!"); hello.removeAttribute("target"); }
    else if (social.linkedin) { hello.href = social.linkedin; hello.target = "_blank"; hello.rel = "noopener"; }
    else hello.href = "#contact";
  };
  applySocial();

  /* ---------- owner mode ---------- */
  const ownerBtn = html('<button class="owner-btn" type="button"></button>');
  // owner button is hidden: open owner mode with Ctrl+Shift+E (or add #owner to the page address)
  const setOwner = on => { syncEdit(on); body.classList.toggle("owner", on); localStorage.setItem("rohini-owner", on ? "1" : ""); ownerBtn.textContent = on ? "✓ Exit owner mode" : "✎ Owner mode"; };
  ownerBtn.onclick = () => setOwner(!body.classList.contains("owner"));
  document.addEventListener("keydown", e => { if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "e") setOwner(!body.classList.contains("owner")); });
  setOwner(!!localStorage.getItem("rohini-owner") || location.hash === "#owner");

  /* ---------- colour themes ---------- */
  const THEMES = [["brown-cream","Brown Cream","#8a6d58"],["modern-purple","Modern Purple","#7c3aed"],["professional-blue","Professional Blue","#1d5fbf"],["creative-pink","Creative Pink","#e0457b"],["nature-green","Nature Green","#2f7d4f"],["creative-orange","Creative Orange","#e8741a"],["black-gold","Black Gold","#d4af37"]];
  const NEW_THEMES = [
    ["sky-blue-black","Sky Blue + Black","#38bdf8","#0b0f19"],
    ["purple-blue-black","Purple + Blue + Black","#a855f7","#3b82f6"],
    ["red-black","Red + Black","#ef4444","#0a0a0a"],
    ["pink-black","Pink + Black","#f9a8d4","#ec4899"],
    ["beige-brown","Beige + Brown","#d6bfa8","#5c4033"],
    ["orange-black","Orange + Black","#f97316","#111111"],
    ["gold-black","Gold + Black","#d4af37","#080808"],
    ["cyan-navy","Cyan + Navy","#06b6d4","#164e63"],
    ["lime-black","Lime + Black","#84cc16","#0b0d08"],
    ["royal-blue-white","Royal Blue + White","#3b82f6","#ffffff"],
    ["maroon-cream","Maroon + Cream","#fb7185","#fbf3ea"],
    ["lavender-slate","Lavender + Slate","#a78bfa","#0f1117"],
    ["teal-charcoal","Teal + Charcoal","#14b8a6","#121212"],
    ["coral-navy","Coral + Navy","#ff7a6b","#0b1730"],
    ["mint-slate","Mint + Slate","#6ee7b7","#111827"]];
  const dot = t => `<i style="background:${t[3] ? `linear-gradient(135deg,${t[2]} 50%,${t[3]} 50%)` : t[2]}"></i>`;
  const btn = t => `<button type="button" data-t="${t[0]}">${dot(t)}${t[1]}</button>`;
  const ORIGINAL_COUNT = THEMES.length;
  THEMES.push(...NEW_THEMES);
  const fab = html(`<div class="theme-fab"><div class="theme-panel"><p>ORIGINAL THEMES</p>${THEMES.slice(0, ORIGINAL_COUNT).map(btn).join("")}<p>NEW COLOUR COMBINATIONS</p>${NEW_THEMES.map(btn).join("")}</div><button type="button" aria-label="Change colour theme">🎨</button></div>`);
  body.appendChild(fab);
  const panel = $(".theme-panel", fab);
  const applyTheme = t => { body.dataset.theme = t; $$("button", panel).forEach(b => b.classList.toggle("on", b.dataset.t === t)); localStorage.setItem("rohini-color", t); };
  fab.lastElementChild.onclick = () => panel.classList.toggle("open");
  panel.onclick = e => { const b = e.target.closest("button"); if (b) applyTheme(b.dataset.t); };
  document.addEventListener("click", e => { if (!fab.contains(e.target)) panel.classList.remove("open"); });
  applyTheme(localStorage.getItem("rohini-color") || "brown-cream");

  /* ---------- profile photo ---------- */
  const photo = $(".photo-frame img"), ph = $(".photo-placeholder");
  const visual = $(".hero-visual");
  const setPhoto = src => {
    if (src === "none") { visual.classList.add("no-photo"); photo.style.display = "none"; return; }
    visual.classList.remove("no-photo"); photo.style.display = ""; photo.src = src;
  };
  photo.addEventListener("error", () => visual.classList.add("no-photo"));
  if (photo.complete && photo.naturalWidth === 0) visual.classList.add("no-photo");
  const photoTools = html('<div class="photo-tools own"></div>');
  photoTools.append(fileBtn("📷 Change photo", "image/*", async f => { const d = await readFile(f, 900); setPhoto(d); await save("profile", d); toast("Photo updated"); }));
  const rp = html('<button class="mini" type="button">↺ Reset</button>');
  rp.onclick = async () => { await remove("profile"); setPhoto("images/profile.jpg"); toast("Default photo restored"); };
  const dp = html('<button class="mini" type="button">🗑 Remove</button>');
  dp.onclick = async () => { if (!confirm("Remove your profile photo?")) return; await save("profile", "none"); setPhoto("none"); toast("Photo removed"); };
  photoTools.append(dp, rp); $(".hero-visual").appendChild(photoTools);
  get("profile").then(d => { if (d) setPhoto(d); });

  /* ---------- projects: filters, image, link ---------- */
  const CATS = ["web","java","java","ui","hackathon","data","data","web"];
  const FILTERS = [["all","All"],["web","Web"],["ui","UI/UX"],["java","Java"],["data","Data"],["hackathon","Hackathon"]];
  const grid = $("#projectGrid"), cards = $$(".project-card", grid);
  cards.forEach((c, i) => c.dataset.cat = CATS[i] || "web");
  const fbar = html(`<div class="project-filters reveal visible">${FILTERS.map((f, i) => `<button type="button" data-f="${f[0]}" class="${i ? "" : "on"}">${f[1]}</button>`).join("")}</div>`);
  grid.before(fbar);
  fbar.onclick = e => { const b = e.target.closest("button"); if (!b) return; $$("button", fbar).forEach(x => x.classList.toggle("on", x === b)); cards.forEach(c => c.classList.toggle("is-hidden", b.dataset.f !== "all" && c.dataset.cat !== b.dataset.f)); };

  const linkOf = i => { try { return (JSON.parse(localStorage.getItem("rohini-project-links") || "{}")[i]) || projects[i].link || ""; } catch (e) { return ""; } };
  const refreshLinks = () => cards.forEach((c, i) => {
    const l = linkOf(i), a = $(".visit-link", c);
    a.hidden = !/^https?:\/\//i.test(l); if (!a.hidden) a.href = l;
  });
  const setProjImg = (i, src) => {
    const art = $(".project-art", cards[i]); $(".art-img", art)?.remove();
    if (!src) return art.classList.remove("has-img");
    const im = document.createElement("img"); im.className = "art-img"; im.alt = projects[i].title; im.src = src; art.prepend(im); art.classList.add("has-img");
  };
  cards.forEach((c, i) => {
    const meta = $(".project-meta", c), arrow = $(".round-arrow", c);
    const right = html('<div class="meta-right"><a class="visit-link" target="_blank" rel="noopener" hidden>VISIT ↗</a></div>');
    right.appendChild(arrow); meta.appendChild(right);
    $(".visit-link", right).addEventListener("click", e => e.stopPropagation());
    const tools = html('<div class="card-tools own"></div>');
    tools.append(fileBtn("🖼 Image", "image/*", async f => { const d = await readFile(f, 1400); setProjImg(i, d); await save("proj-" + i, d); toast("Project image updated"); }));
    const rs = html('<button class="mini" type="button">↺</button>'); rs.title = "Reset image";
    rs.onclick = async () => { await remove("proj-" + i); setProjImg(i, SD.projectImages?.[i] || null); toast("Image reset"); };
    const lk = html('<button class="mini" type="button">🔗 Link</button>');
    lk.onclick = () => { c.click(); setTimeout(() => $("#projectLinkInput").focus(), 80); };
    tools.append(rs, lk); tools.addEventListener("click", e => e.stopPropagation());
    $(".project-art", c).appendChild(tools);
    if (SD.projectImages?.[i]) setProjImg(i, SD.projectImages[i]);
    get("proj-" + i).then(d => { if (d) setProjImg(i, d); });
  });
  $(".project-link-editor").classList.add("own");
  $("#saveProjectLink").addEventListener("click", () => setTimeout(refreshLinks, 50));
  refreshLinks();
  $(".project-footnote").classList.add("own");

  /* ---------- certificates & extra curricular (files or whole folder) ---------- */
  const lb = html('<div class="lightbox"><button type="button" aria-label="Close">×</button><div id="lbBody"></div></div>'); body.appendChild(lb);
  const closeLb = () => { lb.classList.remove("open"); $("#lbBody").innerHTML = ""; };
  lb.onclick = e => { if (e.target === lb || e.target.tagName === "BUTTON") closeLb(); };
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeLb(); });
  const isPdf = c => /pdf/i.test(c.type || "") || /\.pdf$/i.test(c.name || "");
  const okFile = f => /^image\//.test(f.type) || /pdf/i.test(f.type) || /\.(jpe?g|png|webp|gif|pdf)$/i.test(f.name);
  const viewCert = async c => {
    const b = $("#lbBody"); b.innerHTML = "";
    if (isPdf(c)) { const blob = await (await fetch(c.src)).blob(); const fr = document.createElement("iframe"); fr.src = URL.createObjectURL(blob); b.appendChild(fr); }
    else { const im = new Image(); im.src = c.src; im.alt = c.name; b.appendChild(im); }
    lb.classList.add("open");
  };
  function makeBoard({ inputId, galleryId, key, fixed, emptyText }) {
    const old = $("#" + inputId), input = old.cloneNode(true); old.replaceWith(input); // drop any older handler
    const gallery = $("#" + galleryId), label = $('label[for="' + inputId + '"]');
    let items = [];
    const all = () => [...(fixed || []).map(c => ({ name: c.name, type: c.file, src: c.file, fixed: true })), ...items];
    const render = () => {
      const list = all(); gallery.innerHTML = "";
      if (!list.length) { gallery.innerHTML = '<p class="certificate-empty">' + emptyText + "</p>"; return; }
      list.forEach(c => {
        const card = html('<article class="certificate-preview-card"></article>');
        if (isPdf(c)) card.insertAdjacentHTML("beforeend", '<div class="certificate-pdf-preview">PDF</div>');
        else { const im = new Image(); im.src = c.src; im.alt = c.name; card.appendChild(im); }
        card.insertAdjacentHTML("beforeend", "<p></p>"); $("p", card).textContent = c.name;
        const act = html('<div class="cert-actions"></div>');
        const v = html('<button class="mini" type="button">👁 View</button>'); v.onclick = () => viewCert(c); act.appendChild(v);
        if (!c.fixed) { const d = html('<button class="mini own" type="button">🗑 Delete</button>'); d.onclick = async () => { if (!confirm("Delete this file?")) return; items = items.filter(x => x.id !== c.id); await save(key, items); render(); toast("Deleted"); }; act.appendChild(d); }
        card.appendChild(act); gallery.appendChild(card);
      });
    };
    const add = async files => {
      files = files.filter(okFile).sort((x, y) => x.name.localeCompare(y.name, undefined, { numeric: true }));
      if (!files.length) return toast("No image or PDF files found");
      toast("Uploading " + files.length + " file(s)…");
      for (const x of files) items.push({ id: Date.now() + Math.random(), name: x.name, type: x.type, src: await readFile(x, 1600) });
      await save(key, items); render(); toast(files.length + " file(s) added");
    };
    input.addEventListener("change", () => { const fl = [...input.files]; input.value = ""; add(fl); });
    // owner-only: upload a whole folder, delete all
    const folder = html('<label class="certificate-upload-button own folder-btn">📁 Upload folder<input type="file" webkitdirectory multiple hidden></label>');
    const fin = $("input", folder); fin.addEventListener("change", () => { const fl = [...fin.files]; fin.value = ""; add(fl); });
    const clr = html('<button class="mini own clear-all" type="button">🗑 Delete all</button>');
    clr.onclick = async () => { if (!items.length || !confirm("Delete ALL uploaded files in this section?")) return; items = []; await save(key, items); render(); toast("All deleted"); };
    label.after(folder, clr);
    get(key).then(d => { items = d || []; render(); }); render();
    return { items: () => items, fixed: () => fixed || [] };
  }
  ["certificate-upload-copy", "certificate-upload-button", "upload-hint"].forEach(c => $(".certificates-section ." + c)?.classList.add("own"));
  const certBoard = makeBoard({ inputId: "certificateUpload", galleryId: "certificateGallery", key: "certs", fixed: SD.certs, emptyText: "Certificates will be added soon." });
  const extraBoard = makeBoard({ inputId: "extraUpload", galleryId: "extraGallery", key: "extra", fixed: SD.extra, emptyText: "Extra curricular activities will be added soon." });

  /* ---------- resume ---------- */
  let resume = null;
  $$('a[href$="rohini-resume.pdf"]').forEach(a => a.setAttribute("download", "Rohini_P_Resume.pdf"));
  document.addEventListener("click", e => { const a = e.target.closest('a[href$="rohini-resume.pdf"]'); if (a && resume) { e.preventDefault(); download("Rohini_P_Resume.pdf", resume); } });
  $(".resume-inner small").classList.add("own");
  const rbox = html('<div class="resume-owner own"><span id="resumeStatus"></span></div>');
  const upd = () => $("#resumeStatus", rbox).textContent = resume ? "Uploaded resume is active ✓" : "Using resume/rohini-resume.pdf";
  rbox.prepend(fileBtn("⬆ Upload resume (PDF)", "application/pdf,.pdf,.doc,.docx", async f => { resume = await readFile(f, 0); await save("resume", resume); upd(); toast("Resume uploaded"); }));
  const rr = html('<button class="mini" type="button">✕ Remove</button>'); rr.onclick = async () => { resume = null; await remove("resume"); upd(); toast("Uploaded resume removed"); };
  rbox.insertBefore(rr, $("#resumeStatus", rbox)); $(".resume-inner").appendChild(rbox); upd();
  get("resume").then(d => { if (d) { resume = d; upd(); } });

  /* ---------- export / reset (owner) ---------- */
  const bar = html('<div class="owner-bar own"></div>');
  const ex = html('<button class="mini" type="button">⬇ Export files for hosting</button>');
  ex.onclick = async () => {
    const out = [], data = { links: {}, projectImages: {}, certs: [], extra: [], edu: eduNow(), social };
    cards.forEach((_, i) => { const l = linkOf(i); if (l) data.links[i] = l; });
    const p = await get("profile"); if (p && p !== "none") out.push(["profile.jpg", p]);
    if (resume) out.push(["rohini-resume.pdf", resume]);
    for (let i = 0; i < cards.length; i++) { const d = await get("proj-" + i); if (d) { out.push([`project-${i + 1}.jpg`, d]); data.projectImages[i] = `images/projects/project-${i + 1}.jpg`; } }
    [[certBoard, "certificate", "certificates", "certs"], [extraBoard, "extra", "extra", "extra"]].forEach(([bd, pre, dir, k]) => {
      const used = bd.fixed().map(c => +((c.file.match(/-(\d+)\.[a-z]+$/i) || [])[1] || 0)), start = Math.max(0, ...used); // continue numbering after files already published
      bd.items().forEach((c, n) => { const nm = `${pre}-${start + n + 1}.${isPdf(c) ? "pdf" : "jpg"}`; out.push([nm, c.src]); data[k].push({ name: c.name, file: `images/${dir}/` + nm }); });
      bd.fixed().forEach(c => data[k].push(c));
    });
    out.push(["site-data.js", "data:text/javascript;charset=utf-8," + encodeURIComponent("window.SITE_DATA = " + JSON.stringify(data, null, 2) + ";")]);
    for (const [n, d] of out) { download(n, d); await new Promise(r => setTimeout(r, 450)); }
    toast("Exported – see the README for where each file goes");
  };
  const cl = html('<button class="mini" type="button">🧹 Clear browser uploads</button>');
  cl.onclick = async () => { if (confirm("Remove every photo, project image, certificate and resume saved in this browser?")) { await clearAll(); location.reload(); } };
  const ls = html('<button class="mini" type="button">🔗 LinkedIn / GitHub / Email</button>');
  ls.onclick = () => {
    const li = prompt("Your LinkedIn profile URL (https://...)", social.linkedin); if (li === null) return;
    const gh = prompt("Your GitHub profile URL (https://...)", social.github); if (gh === null) return;
    const em = prompt("Your email address (used by the 'Say hello' button)", social.email); if (em === null) return;
    social = { linkedin: li.trim(), github: gh.trim(), email: em.trim() };
    localStorage.setItem("rohini-social", JSON.stringify(social)); applySocial(); toast("Links saved");
  };
  const xt = html('<button class="mini" type="button">✓ Exit owner mode</button>'); xt.onclick = () => { setOwner(false); if (location.hash === "#owner") history.replaceState(null, "", location.pathname); };
  bar.append(ls, ex, cl, xt); body.appendChild(bar);

  /* ---------- 3D cursor, tilt, parallax ---------- */
  if (matchMedia("(pointer:fine)").matches) {
    const ring = html('<div class="cursor-ring"></div>'); body.appendChild(ring);
    let mx = 0, my = 0, rx = 0, ry = 0;
    addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; });
    (function loop() { rx += (mx - rx) * .16; ry += (my - ry) * .16; ring.style.transform = `translate(${rx - 19}px,${ry - 19}px)`; requestAnimationFrame(loop); })();
    document.addEventListener("mouseover", e => ring.classList.toggle("big", !!e.target.closest("a,button,label,.project-card,.certificate-preview-card")));
    cards.forEach(c => {
      c.addEventListener("mousemove", e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(8px)`; });
      c.addEventListener("mouseleave", () => c.style.transform = "");
    });
    const hero = $("#home"), frame = $(".photo-frame"), orbs = $$(".orbit,.hero-star");
    hero.addEventListener("mousemove", e => { const r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; frame.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 14}deg)`; orbs.forEach((o, i) => o.style.translate = `${x * (i + 1) * 14}px ${y * (i + 1) * 14}px`); });
    hero.addEventListener("mouseleave", () => { frame.style.transform = ""; orbs.forEach(o => o.style.translate = ""); });
  }
})();
