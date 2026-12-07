(function () {
  "use strict";
  const A = window.ADVENT, D = window.DAYS;
  const KEY = "leya-advent-" + A.year;
  const params = new URLSearchParams(location.search);
  const TEST = params.has("test");
  const FAKE = params.get("date"); // ?date=2026-12-15 to preview a given day
  const app = document.getElementById("app");
  const MONTH_RU = "декабря";

  /* ── storage ── */
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.players) return s; } catch (e) {}
    return { players: {}, current: null, music: true };
  }
  let store = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
  let me = null;

  /* ── helpers ── */
  const $ = (s, r) => (r || document).querySelector(s);
  function add(el, ...kids) { el.append(...kids.flat().filter(k => k != null && k !== false)); return el; }
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "html") el.innerHTML = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (k === "style") el.setAttribute("style", v);
      else el.setAttribute(k, v === true ? "" : v);
    }
    kids.flat().forEach(c => { if (c == null || c === false) return; el.append(c.nodeType ? c : document.createTextNode(c)); });
    return el;
  }
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function shuffleNot(a) { if (a.length < 2) return a.slice(); let s; let n = 0; do { s = shuffle(a); n++; } while (s.join("\u0001") === a.join("\u0001") && n < 20); return s; }
  function norm(s) {
    return String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.,!?;:"“”()\-–—]/g, " ").replace(/\s+/g, " ").trim();
  }
  function now() {
    if (FAKE) { const [y, m, d] = FAKE.split("-").map(Number); if (y && m && d) return new Date(y, m - 1, d, 12); }
    return new Date();
  }
  function openDate(d) { return new Date(A.year, 11, d, 0, 0, 0); }
  function isOpen(d) { return TEST || now() >= openDate(d); }
  function daysUntil(d) { return Math.ceil((openDate(d) - now()) / 86400000); }
  function plural(n, one, few, many) { const m10 = n % 10, m100 = n % 100; if (m10 === 1 && m100 !== 11) return one; if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few; return many; }
  function dayNo(d) { return d - A.firstDay + 1; }
  function allDays() { const r = []; for (let d = A.firstDay; d <= A.lastDay; d++) r.push(d); return r; }
  function prog(d) { me.days[d] = me.days[d] || { step: 0, pts: 0, max: 0, done: false, notes: {} }; return me.days[d]; }
  function doneCount() { return allDays().filter(d => me.days[d] && me.days[d].done).length; }
  function starCount() { return allDays().reduce((s, d) => s + ((me.days[d] && me.days[d].stars) || 0), 0); }
  function toast(msg) {
    let t = $(".toast"); if (!t) { t = h("div", { class: "toast" }); document.body.append(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2600);
  }
  function burst(emojis) {
    const set = emojis || ["❄️", "⭐", "🎄", "✨", "🎁", "❤️"];
    const cx = innerWidth / 2, cy = innerHeight / 2.4;
    for (let i = 0; i < 26; i++) {
      const s = h("span", { class: "burst" }, set[i % set.length]);
      const ang = Math.random() * Math.PI * 2, dist = 120 + Math.random() * 220;
      s.style.left = cx + "px"; s.style.top = cy + "px";
      s.style.setProperty("--dx", Math.cos(ang) * dist + "px");
      s.style.setProperty("--dy", Math.sin(ang) * dist + 80 + "px");
      s.style.setProperty("--r", (Math.random() * 360 - 180) + "deg");
      document.body.append(s); setTimeout(() => s.remove(), 1700);
    }
  }
  let voiceEl = null;
  function speak(text, rate) {
    const id = window.VOICE && window.VOICE[text];
    if (id) {
      try {
        if (voiceEl) { voiceEl.pause(); voiceEl.onended = null; }
        try { if ("speechSynthesis" in window) speechSynthesis.cancel(); } catch (e) {}
        voiceEl = new Audio("audio/voice/" + id + ".mp3?v=1");
        voiceEl.playbackRate = rate && rate < 0.7 ? 0.75 : 1;
        if (window.Music && Music.duck) Music.duck(true);
        voiceEl.onended = voiceEl.onerror = () => { if (window.Music && Music.duck) Music.duck(false); };
        const pr = voiceEl.play();
        if (pr && pr.catch) pr.catch(() => { if (window.Music && Music.duck) Music.duck(false); speakTTS(text, rate); });
        return true;
      } catch (e) { /* fall back to the browser voice */ }
    }
    return speakTTS(text, rate);
  }
  function speakTTS(text, rate) {
    if (!("speechSynthesis" in window)) { toast("Ваш браузер не умеет озвучивать текст 😔"); return false; }
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const vs = speechSynthesis.getVoices();
      const v = vs.find(v => /en[-_]GB/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang));
      if (v) u.voice = v;
      u.lang = v ? v.lang : "en-GB";
      u.rate = rate || 0.9;
      speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }
  if ("speechSynthesis" in window) { try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices(); } catch (e) {} }
  function sayBtn(text) { return h("button", { class: "say", title: "Послушать", "aria-label": "Послушать", onclick: e => { e.stopPropagation(); speak(text); } }, "🔊"); }
  function ding(ok) { if (window.Music) Music.ding(ok); }

  /* ── music toggle ── */
  function musicBtn() {
    const b = h("button", { class: "chip", title: "Музыка" });
    const paint = () => { b.textContent = Music.on ? "🔔 Музыка" : "🔕 Музыка"; };
    b.onclick = () => { if (Music.on) { Music.stop(); store.music = false; } else { Music.start(); store.music = true; } save(); paint(); };
    paint();
    musicBtn.paint = paint;
    Music.onchange = paint;
    return b;
  }
  function autoMusic() { if (store.music !== false && !Music.on) { Music.start(); musicBtn.paint && setTimeout(musicBtn.paint, 0); } }
  document.addEventListener("pointerdown", function first() { document.removeEventListener("pointerdown", first); if (me) autoMusic(); }, { once: true });

  function titleBlock(small) {
    return h("div", { class: "title" },
      h("div", { class: "pre" }, "Christmas English"),
      h("h1", null, small ? "Advent Calendar" : "Advent Calendar"),
      h("div", { class: "sub" }, "25 days of Christmas English magic"));
  }

  /* ════════ LOGIN ════════ */
  function renderLogin() {
    me = null; store.current = null; save();
    app.innerHTML = "";
    const inp = h("input", { class: "txt", placeholder: "Например: Anna", maxlength: 30, autocomplete: "off", "aria-label": "Ваше имя" });
    const go = () => {
      const name = inp.value.trim().replace(/\s+/g, " ");
      if (!name) { inp.focus(); inp.classList.add("shake"); setTimeout(() => inp.classList.remove("shake"), 400); return; }
      login(name);
    };
    inp.addEventListener("keydown", e => { if (e.key === "Enter") go(); });
    const names = Object.keys(store.players);
    const list = names.length ? h("div", { class: "players" },
      h("div", { class: "lbl" }, "Продолжить как"),
      names.map(n => {
        const p = store.players[n];
        const dn = Object.values(p.days || {}).filter(x => x.done).length;
        const del = h("button", { class: "del", title: "Удалить игрока" }, "✕");
        del.onclick = () => {
          if (!del.classList.contains("sure")) { del.classList.add("sure"); del.textContent = "Удалить?"; setTimeout(() => { del.classList.remove("sure"); del.textContent = "✕"; }, 3000); return; }
          delete store.players[n]; save(); renderLogin();
        };
        return h("div", { class: "pl" }, h("button", { class: "go", onclick: () => login(n) }, "🎅 " + n, h("small", null, dn + "/25 окошек")), del);
      })) : null;
    add(app, 
      titleBlock(),
      h("div", { class: "card login" },
        h("h2", null, "Welcome! 🎄"),
        h("p", null, "Каждый день с 7 по 31 декабря в рождественском домике открывается новое окошко с заданием на 10–15 минут: слова, идиомы, ребусы, история по мотивам фильма «Один дома»… и подарки!"),
        h("p", null, h("b", null, "Как вас зовут?"), " Имя нужно, чтобы сохранять ваш прогресс."),
        h("div", { class: "row" }, inp, h("button", { class: "btn", onclick: go }, "Войти")),
        list,
        h("ul", { class: "how" },
          h("li", null, "Окошко открывается в свой день. Пропустили — можно открыть позже."),
          h("li", null, "Прогресс хранится в этом браузере на этом устройстве."),
          h("li", null, "Задания со значком ⭐ — для тех, кто хочет посложнее."),
          h("li", null, "🎁 В окошке 25 декабря может спрятаться подарок: скидка 10% на занятие или бесплатный урок!"))
      )
    );
    setTimeout(() => inp.focus(), 50);
  }
  function login(name) {
    if (!store.players[name]) store.players[name] = { name, created: Date.now(), days: {} };
    store.current = name; me = store.players[name]; save();
    autoMusic();
    renderHouse();
  }

  /* ════════ HOUSE ════════ */
  function winState(d) {
    const p = me.days[d];
    if (p && p.done) return "done";
    return isOpen(d) ? "open" : "locked";
  }
  function todayDay() {
    const n = now();
    if (n.getFullYear() === A.year && n.getMonth() === 11 && n.getDate() >= A.firstDay) return n.getDate();
    return null;
  }
  function makeWin(d, extra) {
    const st = winState(d), dd = D[d];
    const cls = "win " + st + (todayDay() === d && st === "open" ? " today" : "") + (extra ? " " + extra : "");
    const b = h("button", { class: cls, "aria-label": d + " декабря", onclick: () => clickWin(d) },
      h("span", { class: "room" }, st === "done" ? h("span", { class: "emo" }, dd.emoji) : null),
      h("span", { class: "sh l" }), h("span", { class: "sh r" }),
      st === "done" ? h("span", { class: "tick" }, d) : h("span", { class: "num" }, String(d)));
    return b;
  }
  function makeDoor() {
    const d = A.door, st = winState(d);
    return h("button", { class: "door " + st, "aria-label": d + " декабря — финал", onclick: () => clickWin(d) },
      h("span", { class: "bow" }, "🎀"),
      h("span", { class: "wreath" }, h("b", null, String(d))),
      h("span", { class: "knob" }),
      h("span", { class: "state" }, st === "done" ? "🏆" : st === "open" ? "✨" : ""));
  }
  function clickWin(d) {
    if (!isOpen(d)) {
      const n = daysUntil(d);
      toast(`Окошко ${d} ${MONTH_RU} ещё закрыто ✨ Откроется через ${n} ${plural(n, "день", "дня", "дней")}`);
      Music.ding(false);
      return;
    }
    renderDay(d);
  }
  function renderHouse() {
    app.innerHTML = "";
    scrollTo(0, 0);
    const lights = h("div", { class: "lights" });
    const cols = ["#ff5a5a", "#ffd34d", "#5ad1ff", "#7dff8a", "#ff8af0"];
    for (let i = 0; i < 22; i++) {
      const x = (i + 0.5) / 22;
      add(lights, h("i", { style: `left:${x * 100}%;top:${Math.sin(x * Math.PI * 4) * 4 + 6}px;background:${cols[i % cols.length]};box-shadow:0 0 8px ${cols[i % cols.length]};animation-delay:${(i % 4) * 0.35}s` }));
    }
    const house = h("div", { class: "house" },
      h("div", { class: "chimney" }, h("span", { class: "smoke" }), h("span", { class: "smoke" }), h("span", { class: "smoke" })),
      h("div", { class: "roof" }, h("div", { class: "tri" }), h("div", { class: "snowcap" }),
        h("div", { class: "attic" }, A.attic.map(d => makeWin(d))), h("div", { class: "eave" }), lights),
      h("div", { class: "facade" },
        A.floors.map(row => h("div", { class: "floor" }, row.map(d => makeWin(d)))),
        h("div", { class: "floor ground" }, A.ground.map(d => d === A.door ? makeDoor() : makeWin(d)))),
      h("div", { class: "steps" })
    );
    const dc = doneCount();
    const td = todayDay();
    let notice;
    const n = now();
    if (!TEST && n < openDate(A.firstDay)) {
      const k = daysUntil(A.firstDay);
      notice = h("p", { class: "notice" }, "Первое окошко откроется ", h("b", null, "7 декабря"), ` — через ${k} ${plural(k, "день", "дня", "дней")}. А пока включите музыку и полюбуйтесь домиком! 🎄`);
    } else if (td && td <= A.lastDay && !(me.days[td] && me.days[td].done)) {
      notice = h("p", { class: "notice" }, "Сегодня ", h("b", null, td + " " + MONTH_RU), ": светится окошко ", h("b", null, "№ " + td), ". Нажмите на него!");
    } else if (dc === 25) {
      notice = h("p", { class: "notice" }, "Все 25 окошек открыты! Вы — настоящий ", h("b", null, "Christmas English Star"), " 🏆");
    } else {
      notice = h("p", { class: "notice" }, "Светящиеся окошки уже можно открыть. Номер окошка — это дата декабря.");
    }
    const missed = allDays().filter(d => isOpen(d) && !(me.days[d] && me.days[d].done));
    add(app, 
      h("div", { class: "topbar" },
        h("div", { class: "who" }, "🎅 " + me.name, " ", h("small", null, "⭐ " + starCount())),
        h("div", null, me.prize ? h("button", { class: "chip gold", onclick: () => renderPrize(false) }, "🎁 Мой подарок") : null, " ", musicBtn(), " ", h("button", { class: "chip", onclick: renderLogin }, "👤 Сменить"))),
      titleBlock(true),
      notice,
      h("div", { class: "scene" },
        h("div", { class: "moon" }),
        house,
        h("div", { class: "ground-snow" }),
        h("span", { class: "tree l" }, "🎄"), h("span", { class: "tree r" }, "🎄"), h("span", { class: "snowman" }, "⛄")),
      h("div", { class: "progress" },
        h("div", { class: "bar" }, h("i", { style: `width:${dc / 25 * 100}%` })),
        h("div", { class: "meta" }, h("span", null, `Открыто ${dc} из 25`), h("span", null, `⭐ ${starCount()} из 75`))),
      missed.length ? h("div", { class: "cta" }, h("button", { class: "btn gold", onclick: () => renderDay(td && missed.includes(td) ? td : missed[0]) },
        td && missed.includes(td) ? `Открыть окошко ${td} →` : `Продолжить: окошко ${missed[0]} →`)) : null
    );
  }

  /* ════════ DAY ════════ */
  let cur = null; // {d, i}
  function renderDay(d) {
    const p = prog(d);
    cur = { d };
    if (p.done) return renderDone(d, true);
    if (p.step === 0 && !p.started) return renderIntro(d);
    renderStep(d, p.step);
  }
  function dayFrame(d, i, body) {
    const dd = D[d];
    app.innerHTML = "";
    scrollTo(0, 0);
    const dots = h("div", { class: "dots" }, dd.steps.map((_, k) => h("i", { class: k < i ? "on" : k === i ? "cur" : "" })));
    add(app, 
      h("div", { class: "dayhead" },
        h("button", { class: "chip", onclick: renderHouse }, "← К домику"),
        h("div", { class: "dt" }, `День ${dayNo(d)} · ${d} ${MONTH_RU}`)),
      h("div", { class: "daytitle" }, h("div", { class: "tag" }, dd.tag), h("h2", null, dd.emoji + " " + dd.title)),
      i != null ? dots : null,
      body);
  }
  function renderIntro(d) {
    const dd = D[d];
    const body = h("div", { class: "card" },
      h("div", { class: "big-emoji" }, dd.emoji),
      h("p", { class: "lead" }, dd.intro),
      h("div", { class: "meta-row" }, h("span", null, "⏱ ≈ " + dd.minutes + " мин"), h("span", null, "📋 " + dd.steps.length + " " + plural(dd.steps.length, "шаг", "шага", "шагов"))),
      h("div", { class: "foot" }, h("span", { class: "sp" }), h("button", { class: "btn", onclick: () => { prog(d).started = true; save(); renderStep(d, 0); } }, "Начать! 🎄")));
    dayFrame(d, null, body);
  }
  function renderStep(d, i) {
    const dd = D[d], st = dd.steps[i];
    if (!st) return finishDay(d);
    const box = h("div", { class: "card step" });
    add(box, h("h3", null, st.title, st.bonus ? h("span", { class: "badge" }, "по желанию") : null));
    if (st.intro) add(box, h("p", { class: "intro" }, st.intro));
    const foot = h("div", { class: "foot" });
    const next = (pts, max) => {
      const p = prog(d);
      p.pts += pts || 0; p.max += max || 0; p.step = i + 1; save();
      renderStep(d, i + 1);
    };
    const R = RENDER[st.type];
    R(st, box, next, foot, d, i);
    if (st.bonus) foot.prepend(h("button", { class: "btn ghost", onclick: () => next(0, 0) }, "Пропустить"));
    add(box, foot);
    dayFrame(d, i, box);
  }
  function finishDay(d) {
    const p = prog(d);
    const ratio = p.max ? p.pts / p.max : 1;
    p.stars = Math.max(p.stars || 0, ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : 1);
    const first = !p.redo;
    p.done = true;
    const won = null;
    save();
    Music.fanfare(); burst();
    if (won) return renderPrize(true);
    renderDone(d, false);
  }
  /* ── random surprise prize: one per player ── */
  /* ── Christmas gift (25 Dec): everyone gets one, type is random ── */
  const PRIZES = {
    disc: { t: "10% OFF", s: "скидка 10% на занятие английским", e: "🎟️" },
    free: { t: "1 FREE LESSON", s: "один бесплатный урок английского", e: "🎓" }
  };
  const GIFT_CHANCE = 0.4;
  function drawGift() {
    if (me.prize) return me.prize;
    if (me.noGift) return null;
    if (Math.random() >= GIFT_CHANCE) { me.noGift = true; return null; }
    const type = Math.random() < 0.35 ? "free" : "disc";
    const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "LEYA-"; for (let k = 0; k < 4; k++) code += abc[Math.floor(Math.random() * abc.length)];
    me.prize = { type, day: A.giftDay, code, at: new Date().toLocaleDateString("ru-RU") };
    return me.prize;
  }
  function renderPrize(fresh) {
    const z = me.prize, P = PRIZES[z.type];
    if (fresh) setTimeout(() => burst(["🎁", "🎉", "⭐", "✨"]), 200);
    const body = h("div", { class: "card", style: "text-align:center" },
      fresh ? h("h2", null, "Сюрприз! 🎉") : h("h2", null, "Ваш приз 🎁"),
      fresh ? h("p", { class: "lead" }, `В рождественском окошке спрятался ещё один приз, и он достался именно вам!`) : null,
      h("div", { class: "cert" },
        h("div", { class: "k" }, "Christmas English Advent Calendar"),
        h("div", { class: "t" }, "Lucky Surprise"),
        h("div", { class: "n" }, me.name),
        h("div", { class: "gift" }, h("div", null, P.e + " " + P.t, h("small", null, P.s))),
        h("div", null, "Код: ", h("b", { style: "font-size:20px;letter-spacing:2px" }, z.code)),
        h("div", { style: "font-size:13px;color:var(--ink2);margin-top:4px" }, "Окошко " + z.day + " · " + z.at),
        h("div", { class: "from" }, "leya.english"),
        h("div", { class: "seal" }, "🍀")),
      h("div", { class: "callout" }, "🎁 ", h("b", null, "Как получить:"), " сделайте скриншот и пришлите его с кодом в личные сообщения группы. Приз выпадает только один раз."),
      h("div", { class: "foot", style: "justify-content:center" },
        h("button", { class: "btn gold", onclick: () => renderDone(z.day, false) }, "Дальше →"),
        h("button", { class: "btn", onclick: renderHouse }, "К домику 🏠")));
    dayFrame(z.day, null, body);
  }
  function renderDone(d, again) {
    const p = prog(d), dd = D[d];
    const nextOpen = allDays().find(x => x > d && !(me.days[x] && me.days[x].done));
    let tomorrow = null;
    if (nextOpen) tomorrow = isOpen(nextOpen) ? `Следующее окошко (${nextOpen} ${MONTH_RU}) уже можно открыть!` : `Следующее окошко откроется ${nextOpen} ${MONTH_RU}. До встречи! ❄️`;
    const body = h("div", { class: "card", style: "text-align:center" },
      h("div", { class: "big-emoji" }, dd.emoji),
      h("h2", null, again ? `Окошко ${d} уже открыто` : `Окошко ${d} открыто! 🎉`),
      h("div", { class: "stars" }, [1, 2, 3].map(k => h("span", { class: k <= p.stars ? "" : "off" }, "⭐"))),
      p.max ? h("p", null, `Правильно с первой попытки: ${p.pts} из ${p.max}`) : null,
      h("p", null, again ? "Можно пройти день ещё раз, чтобы повторить материал." : "Great job! Вы стали ещё на шаг ближе к Christmas English Magic."),
      tomorrow && d !== A.lastDay ? h("p", null, h("b", null, tomorrow)) : null,
      h("div", { class: "foot", style: "justify-content:center" },
        h("button", { class: "btn ghost", onclick: () => { me.days[d] = { step: 0, pts: 0, max: 0, done: false, notes: (p.notes || {}), board: p.board, started: true, redo: true, stars: p.stars }; save(); renderStep(d, 0); } }, "🔁 Пройти ещё раз"),
        (dd.gift || dd.final) ? h("button", { class: "btn gold", onclick: () => { cur = { d }; showCert(d); } }, dd.gift ? "🎁 Мой подарок" : "🏆 Сертификат") : null,
        h("button", { class: "btn", onclick: renderHouse }, "К домику 🏠")));
    dayFrame(d, null, body);
  }
  function showCert(d) {
    const box = h("div", { class: "card step" });
    const foot = h("div", { class: "foot" });
    RENDER[D[d].gift ? "gift" : "final"]({}, box, () => renderHouse(), foot, d);
    add(box, foot);
    dayFrame(d, null, box);
  }

  /* ════════ STEP RENDERERS ════════ */
  const RENDER = {};

  RENDER.learn = (st, box, next, foot) => {
    const grid = h("div", { class: "cards" });
    let seen = new Set();
    st.cards.forEach((c, k) => {
      const card = h("button", { class: "fc", "aria-label": c.en },
        h("div", { class: "in" },
          h("div", { class: "f" }, h("div", { class: "e" }, c.e || "✨"), h("div", { class: "w" }, c.en), h("div", { class: "hint" }, "нажмите, чтобы перевернуть")),
          h("div", { class: "b" }, h("div", { class: "ru" }, c.ru), h("div", { class: "ex" }, c.ex))));
      const s = sayBtn(c.en + ". " + (c.ex || ""));
      add(card.querySelector(".f"), s);
      card.onclick = () => { card.classList.toggle("flip"); seen.add(k); };
      add(grid, card);
    });
    add(box, grid);
    add(foot, h("span", { class: "sp" }), h("button", { class: "btn", onclick: () => next(0, 0) }, "Запомнил(а)! Дальше →"));
  };

  function readingText(st, box) {
    if (!st.text) return;
    add(box, h("details", { class: "textbox", open: true }, h("summary", null, "📖 Текст ", sayBtn(st.text)), h("div", { class: "text" }, st.text)));
  }

  RENDER.quiz = (st, box, next, foot) => {
    readingText(st, box);
    const area = h("div");
    add(box, area);
    let k = 0, pts = 0;
    const items = st.items;
    function show() {
      area.innerHTML = "";
      foot.querySelectorAll(".qnext").forEach(b => b.remove());
      const it = items[k];
      const order = shuffle(it.o.map((_, j) => j));
      // keep True/False in natural order
      const ord = it.o.length === 2 && /^(True|False)$/.test(it.o[0]) ? [0, 1] : order;
      const fb = h("div", { class: "fb" });
      const why = h("div");
      const opts = h("div", { class: "opts" }, ord.map(j => {
        const b = h("button", { class: "opt" }, it.o[j]);
        b.onclick = () => {
          opts.querySelectorAll("button").forEach(x => x.disabled = true);
          const ok = j === it.a;
          if (ok) { b.classList.add("right"); pts++; fb.className = "fb ok"; fb.textContent = ["Correct! ✨", "Well done! 🎉", "Brilliant! ⭐", "That's right! 🎄"][k % 4]; }
          else { b.classList.add("wrong"); b.classList.add("shake"); opts.children[ord.indexOf(it.a)].classList.add("right"); fb.className = "fb no"; fb.textContent = "Not quite. Правильный ответ отмечен зелёным."; }
          ding(ok);
          if (it.why) why.append(h("div", { class: "why" }, "💡 " + it.why));
          const nb = h("button", { class: "btn qnext" }, k < items.length - 1 ? "Дальше →" : "Готово ✓");
          nb.onclick = () => { k++; if (k < items.length) show(); else next(pts, items.length); };
          add(foot, nb);
          nb.focus({ preventScroll: true });
        };
        return b;
      }));
      add(area, h("div", { class: "qcount" }, `Вопрос ${k + 1} из ${items.length}`), h("div", { class: "q" }, it.q), opts, fb, why);
    }
    add(foot, h("span", { class: "sp" }));
    show();
  };

  RENDER.match = (st, box, next, foot) => {
    const pairs = st.pairs;
    let sel = null, left = 0, mistakes = 0;
    const big = s => /^\p{Extended_Pictographic}/u.test(s) && s.length <= 4;
    const L = h("div", { class: "col" }), Rr = h("div", { class: "col" });
    const fb = h("div", { class: "fb" });
    const mk = (txt, idx, side) => {
      const b = h("button", { class: "mi" + (big(txt) ? " big" : "") }, txt);
      b.dataset.idx = idx; b.dataset.side = side;
      b.onclick = () => {
        if (b.classList.contains("ok")) return;
        if (!sel || sel.dataset.side === side) { if (sel) sel.classList.remove("sel"); sel = b; b.classList.add("sel"); return; }
        if (sel.dataset.idx === b.dataset.idx) {
          sel.classList.remove("sel"); sel.classList.add("ok"); b.classList.add("ok"); sel.disabled = b.disabled = true; sel = null; left++;
          ding(true);
          if (left === pairs.length) {
            fb.className = "fb ok"; fb.textContent = mistakes ? `Готово! Ошибок: ${mistakes}` : "Perfect! Без единой ошибки 🎉";
            nb.disabled = false;
          }
        } else {
          mistakes++; ding(false);
          [sel, b].forEach(x => { x.classList.add("shake"); setTimeout(() => x.classList.remove("shake"), 400); });
          sel.classList.remove("sel"); sel = null;
        }
      };
      return b;
    };
    shuffle(pairs.map((p, i) => i)).forEach(i => L.append(mk(pairs[i][0], i, "L")));
    shuffle(pairs.map((p, i) => i)).forEach(i => Rr.append(mk(pairs[i][1], i, "R")));
    add(box, h("div", { class: "match" }, L, Rr), fb);
    const nb = h("button", { class: "btn", disabled: true, onclick: () => next(Math.max(0, pairs.length - mistakes), pairs.length) }, "Дальше →");
    add(foot, h("span", { class: "sp" }), nb);
  };

  RENDER.scramble = (st, box, next, foot) => {
    const area = h("div"); add(box, area);
    let k = 0, pts = 0;
    add(foot, h("span", { class: "sp" }));
    function show() {
      area.innerHTML = "";
      foot.querySelectorAll(".qnext").forEach(b => b.remove());
      const it = st.items[k], word = it.w.toLowerCase();
      let picked = [], tries = 0;
      const slots = h("div", { class: "slots" });
      const tiles = h("div", { class: "tiles" });
      const fb = h("div", { class: "fb" });
      const letters = shuffleNot(word.split(""));
      const tileEls = letters.map((ch, j) => {
        const t = h("button", { class: "tile" }, ch);
        t.onclick = () => { if (t.classList.contains("used") || picked.length >= word.length) return; t.classList.add("used"); picked.push(j); paint(); if (picked.length === word.length) check(); };
        return t;
      });
      add(tiles, ...tileEls);
      function paint() {
        slots.innerHTML = "";
        for (let s = 0; s < word.length; s++) add(slots, h("span", { class: "slot" + (s < picked.length ? " filled" : "") }, s < picked.length ? letters[picked[s]] : ""));
      }
      function reset() { picked = []; tileEls.forEach(t => t.classList.remove("used")); paint(); }
      function back() { const j = picked.pop(); if (j != null) tileEls[j].classList.remove("used"); paint(); }
      function check() {
        const got = picked.map(j => letters[j]).join("");
        if (got === word) {
          if (tries === 0) pts++;
          fb.className = "fb ok"; fb.textContent = "✓ " + it.w + " — отлично!"; ding(true);
          tiles.querySelectorAll("button").forEach(b => b.disabled = true);
          done();
        } else {
          tries++; ding(false); slots.classList.add("shake");
          fb.className = "fb no"; fb.textContent = "Почти! Попробуйте ещё раз.";
          setTimeout(() => { slots.classList.remove("shake"); reset(); }, 500);
          if (tries >= 2 && !area.querySelector(".showans")) {
            add(area, h("button", { class: "btn ghost showans", onclick: () => { fb.className = "fb no"; fb.textContent = "Ответ: " + it.w; tiles.querySelectorAll("button").forEach(b => b.disabled = true); done(); } }, "Показать ответ"));
          }
        }
      }
      function done() {
        area.querySelectorAll(".showans, .ctl").forEach(b => b.remove());
        const nb = h("button", { class: "btn qnext" }, k < st.items.length - 1 ? "Дальше →" : "Готово ✓");
        nb.onclick = () => { k++; if (k < st.items.length) show(); else next(pts, st.items.length); };
        add(foot, nb);
      }
      paint();
      add(area, h("div", { class: "qcount" }, `Слово ${k + 1} из ${st.items.length}`),
        h("div", { class: "q" }, "💡 " + it.h), slots, tiles,
        h("div", { class: "foot ctl", style: "justify-content:center;margin-top:10px" },
          h("button", { class: "chip", style: "color:var(--ink);background:var(--paper2)", onclick: back }, "⌫ Стереть"),
          h("button", { class: "chip", style: "color:var(--ink);background:var(--paper2)", onclick: reset }, "↺ Заново")),
        fb);
    }
    show();
  };

  RENDER.gap = (st, box, next, foot, d) => {
    const area = h("div"); add(box, area);
    let k = 0, pts = 0;
    const pr = prog(d);
    if (st.code) pr.code = [];
    const codeBox = st.code ? h("div", { class: "codebox" }, st.items.map(() => h("span", null, "?")))
      : st.showCode ? h("div", { class: "codebox" }, (pr.code || []).map(c => h("span", null, c))) : null;
    if (codeBox) box.insertBefore(codeBox, area);
    add(foot, h("span", { class: "sp" }));
    function show() {
      area.innerHTML = "";
      foot.querySelectorAll(".qnext,.qcheck").forEach(b => b.remove());
      const it = st.items[k];
      let tries = 0, solved = false;
      const inp = h("input", { autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": "Ответ" });
      const parts = it.s.split("___");
      const line = h("div", { class: "gapline" }, parts[0], inp, parts[1] || "");
      const fb = h("div", { class: "fb" });
      const check = () => {
        if (solved) return;
        const v = norm(inp.value);
        if (!v) { inp.focus(); return; }
        if (it.a.some(a => norm(a) === v)) {
          solved = true; if (tries === 0) pts++;
          inp.className = "ok"; inp.disabled = true; fb.className = "fb ok"; fb.textContent = "Correct! ✨"; ding(true);
          finish();
        } else {
          tries++; inp.className = "no"; ding(false); line.classList.add("shake"); setTimeout(() => line.classList.remove("shake"), 400);
          if (tries >= 2) { solved = true; inp.disabled = true; fb.className = "fb no"; fb.textContent = "Правильный ответ: " + it.a[0]; finish(); }
          else { fb.className = "fb no"; fb.textContent = "Not quite — попробуйте ещё раз (проверьте написание)."; inp.select(); }
        }
      };
      function finish() {
        cb.remove();
        if (st.code) { const L = it.a[0][0].toUpperCase(); codeBox.children[k].textContent = L; pr.code[k] = L; save(); }
        const nb = h("button", { class: "btn qnext" }, k < st.items.length - 1 ? "Дальше →" : "Готово ✓");
        nb.onclick = () => { k++; if (k < st.items.length) show(); else next(pts, st.items.length); };
        add(foot, nb); nb.focus({ preventScroll: true });
      }
      inp.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); solved ? foot.querySelector(".qnext") && foot.querySelector(".qnext").click() : check(); } });
      const cb = h("button", { class: "btn green qcheck", onclick: check }, "Проверить");
      add(foot, cb);
      add(area, st.items.length > 1 ? h("div", { class: "qcount" }, `${k + 1} из ${st.items.length}`) : null, line, fb);
      setTimeout(() => inp.focus({ preventScroll: true }), 30);
    }
    show();
  };

  RENDER.order = (st, box, next, foot) => {
    const area = h("div"); add(box, area);
    let k = 0, pts = 0;
    add(foot, h("span", { class: "sp" }));
    function show() {
      area.innerHTML = "";
      foot.querySelectorAll(".qnext").forEach(b => b.remove());
      const it = st.items[k];
      const lines = !!it.parts;
      const tokens = lines ? it.parts.slice() : it.t.split(" ");
      const mixed = shuffleNot(tokens.map((_, j) => j));
      let picked = [], tries = 0, solved = false;
      const ans = h("div", { class: "answer" + (lines ? " col" : "") });
      const pool = h("div", { class: "tiles" + (lines ? " col" : "") });
      const fb = h("div", { class: "fb" });
      const els = mixed.map(j => {
        const t = h("button", { class: "tile word" + (lines ? " line" : "") }, tokens[j]);
        t.onclick = () => { if (solved) return; if (picked.includes(j)) { picked = picked.filter(x => x !== j); } else picked.push(j); paint(); if (picked.length === tokens.length) check(); };
        t._j = j; return t;
      });
      function paint() {
        ans.innerHTML = ""; pool.innerHTML = "";
        picked.forEach(j => add(ans, els.find(e => e._j === j)));
        els.filter(e => !picked.includes(e._j)).forEach(e => add(pool, e));
        if (!picked.length) add(ans, h("span", { style: "color:var(--ink2);padding:10px" }, lines ? "Нажимайте шаги по порядку…" : "Нажимайте слова по порядку…"));
      }
      function check() {
        const got = picked.map(j => tokens[j]).join("\u0001"), want = tokens.join("\u0001");
        if (got === want) {
          solved = true; if (tries === 0) pts++; fb.className = "fb ok"; fb.textContent = "Perfect! 🎉"; ding(true); done();
        } else {
          tries++; ding(false); ans.classList.add("shake"); setTimeout(() => ans.classList.remove("shake"), 400);
          if (tries >= 3) { solved = true; fb.className = "fb no"; fb.innerHTML = ""; add(fb, "Правильно так: ", h("div", { style: "white-space:pre-line;color:var(--ink);margin-top:4px" }, lines ? tokens.map((t, n) => (n + 1) + ". " + t).join("\n") : tokens.join(" "))); done(); }
          else { fb.className = "fb no"; fb.textContent = "Порядок не тот. Нажмите на элемент, чтобы вернуть его, и попробуйте ещё."; }
        }
      }
      function done() {
        const nb = h("button", { class: "btn qnext" }, k < st.items.length - 1 ? "Дальше →" : "Готово ✓");
        nb.onclick = () => { k++; if (k < st.items.length) show(); else next(pts, st.items.length); };
        add(foot, nb);
      }
      paint();
      add(area, st.items.length > 1 ? h("div", { class: "qcount" }, `${k + 1} из ${st.items.length}`) : null,
        it.ru && !lines ? h("p", { class: "ruhint" }, "«" + it.ru + "»") : null, ans, pool, fb);
    }
    show();
  };

  RENDER.listen = (st, box, next, foot) => {
    const area = h("div"); add(box, area);
    let k = 0, pts = 0;
    const tts = true;
    add(foot, h("span", { class: "sp" }));
    function show() {
      area.innerHTML = "";
      foot.querySelectorAll(".qnext,.qcheck").forEach(b => b.remove());
      const it = st.items[k];
      let tries = 0, solved = false;
      const inp = h("textarea", { class: "txt", style: "min-height:70px", placeholder: "Напечатайте, что услышали…", autocapitalize: "off", spellcheck: "false" });
      const fb = h("div", { class: "fb" });
      const peek = h("div", { class: "why", style: "display:none" }, it.t);
      const controls = h("div", { class: "foot", style: "justify-content:center;margin:4px 0 12px" },
        h("button", { class: "btn gold", onclick: () => speak(it.t, 0.85) }, "🔊 Слушать"),
        h("button", { class: "btn ghost", onclick: () => speak(it.t, 0.55) }, "🐢 Медленно"),
        !tts ? h("button", { class: "btn ghost", onclick: () => { peek.style.display = "block"; setTimeout(() => peek.style.display = "none", 3000); } }, "👁 Показать на 3 секунды") : null);
      const check = () => {
        if (solved) return;
        const v = norm(inp.value); if (!v) return inp.focus();
        if (v === norm(it.t)) { solved = true; if (tries === 0) pts++; fb.className = "fb ok"; fb.textContent = "Excellent! ✓"; ding(true); finish(); }
        else {
          tries++; ding(false);
          const want = norm(it.t).split(" "), got = v.split(" ");
          const bad = want.filter((w, n) => got[n] !== w).length;
          if (tries >= 2) { solved = true; fb.className = "fb no"; fb.textContent = "Правильно: " + it.t; finish(); }
          else { fb.className = "fb no"; fb.textContent = `Почти! Слов с ошибкой: ${bad || 1}. Послушайте ещё раз и исправьте.`; }
        }
      };
      function finish() {
        cb.remove(); inp.disabled = true;
        const nb = h("button", { class: "btn qnext" }, k < st.items.length - 1 ? "Дальше →" : "Готово ✓");
        nb.onclick = () => { k++; if (k < st.items.length) show(); else next(pts, st.items.length); };
        add(foot, nb);
      }
      const cb = h("button", { class: "btn green qcheck", onclick: check }, "Проверить");
      add(foot, cb);
      inp.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); check(); } });
      add(area, h("div", { class: "qcount" }, `${k + 1} из ${st.items.length}`),
        !tts ? h("p", { class: "intro" }, "Ваш браузер не озвучивает текст: нажмите «Показать на 3 секунды», запомните фразу и напишите её по памяти.") : null,
        controls, peek, inp, fb);
    }
    show();
  };

  RENDER.open = (st, box, next, foot, d, i) => {
    const p = prog(d);
    add(box, h("div", { class: "prompt" }, st.prompt));
    let timerDone = !st.timer;
    if (st.timer) {
      let left = st.timer, run = null;
      const clk = h("div", { class: "clock" }, h("span", null, fmt(left)));
      function fmt(s) { return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
      function paint() { clk.firstChild.textContent = fmt(left); clk.style.setProperty("--p", ((st.timer - left) / st.timer * 100) + "%"); }
      const sb = h("button", { class: "btn green" }, "▶ Старт");
      sb.onclick = () => {
        if (run) { clearInterval(run); run = null; sb.textContent = "▶ Дальше"; return; }
        if (left <= 0) left = st.timer;
        sb.textContent = "⏸ Пауза";
        run = setInterval(() => {
          if (!document.body.contains(clk)) { clearInterval(run); return; }
          left--; paint();
          if (left <= 0) { clearInterval(run); run = null; sb.textContent = "↺ Ещё раз"; timerDone = true; Music.fanfare(); burst(["🎤", "⭐", "🎉"]); toast("2 минуты! Вы молодец! 🎉"); }
        }, 1000);
      };
      paint();
      add(box, h("div", { class: "timer" }, clk, h("div", { class: "row" }, sb)));
    }
    if (st.phrases && st.phrases.length) add(box, h("div", { class: "intro", style: "margin:4px 0 0" }, "Фразы-помощники (нажмите, чтобы вставить):"));
    const ta = h("textarea", { class: "txt", placeholder: st.timer ? "Заметки (по желанию)…" : "Пишите здесь на английском…" });
    ta.value = (p.notes && p.notes[i]) || "";
    ta.oninput = () => { p.notes = p.notes || {}; p.notes[i] = ta.value; save(); };
    if (st.phrases && st.phrases.length) add(box, h("div", { class: "phr" }, st.phrases.map(ph => h("button", { onclick: () => { const ins = ph.replace(/…$/, " "); ta.value += (ta.value && !/\s$/.test(ta.value) ? " " : "") + ins; ta.oninput(); ta.focus(); } }, ph))));
    add(box, ta);
    const copy = h("button", { class: "btn ghost", onclick: async () => {
      try { await navigator.clipboard.writeText(ta.value); toast("Скопировано! Можно отправить преподавателю 💌"); }
      catch (e) { ta.select(); toast("Выделено — скопируйте вручную"); }
    } }, "📋 Копировать");
    add(foot, copy, h("span", { class: "sp" }));
    const doneBtn = h("button", { class: "btn" }, "Готово ✓");
    doneBtn.onclick = () => {
      if (st.timer && !timerDone && ta.value.trim().length < 3) { toast("Нажмите «Старт» и поговорите 2 минуты — или нажмите «Ответил(а) устно»"); return; }
      if (!st.timer && ta.value.trim().length < 15) { toast("Напишите хотя бы пару предложений 🙂 или нажмите «Ответил(а) устно»"); ta.focus(); return; }
      next(0, 0);
    };
    add(foot, h("button", { class: "btn ghost", onclick: () => next(0, 0) }, "🗣 Ответил(а) устно"), doneBtn);
  };

  RENDER.watch = (st, box, next, foot, d, i) => {
    const p = prog(d);
    add(box,
      h("div", { class: "scene-card" },
        h("div", { class: "sc-k" }, "🎬 Эпизод для просмотра · 10–15 минут"),
        h("p", null, st.scene),
        st.time ? h("p", null, h("b", null, "Таймкод: "), st.time) : null,
        st.link ? h("a", { class: "btn gold", href: st.link, target: "_blank", rel: "noopener" }, "▶ Смотреть эпизод") : null),
      h("div", { class: "callout", style: "margin-top:10px" }, "💡 Смотрите на английском с английскими субтитрами. Если что-то непонятно, остановите и пересмотрите момент, так запоминается лучше всего."),
      h("p", { class: "intro", style: "margin-top:14px" }, h("b", null, "Во время просмотра ответьте на вопросы (письменно или вслух):")),
      h("ol", { class: "wq" }, st.questions.map(q => h("li", null, q, " ", sayBtn(q)))));
    const ta = h("textarea", { class: "txt", style: "min-height:100px", placeholder: "Ваши ответы на английском (по желанию)…" });
    ta.value = (p.notes && p.notes[i]) || "";
    ta.oninput = () => { p.notes = p.notes || {}; p.notes[i] = ta.value; save(); };
    add(box, ta);
    add(foot, h("button", { class: "btn ghost", onclick: () => next(0, 0) }, "Не могу посмотреть сейчас"), h("span", { class: "sp" }),
      h("button", { class: "btn", onclick: () => next(0, 0) }, "Посмотрел(а) ✓"));
  };

  RENDER.board = (st, box, next, foot, d, i) => {
    const p = prog(d);
    p.board = p.board || {};
    const wrap = h("div", { class: "cert", style: "text-align:left;padding:20px 16px" },
      h("div", { class: "k", style: "text-align:center" }, me.name + "'s"),
      h("div", { class: "t", style: "text-align:center" }, "Vision Board 2027"),
      h("div", { class: "board" }, st.fields.map(f => {
        const ta = h("textarea", { placeholder: "…" });
        ta.value = p.board[f.k] || "";
        ta.oninput = () => { p.board[f.k] = ta.value; save(); };
        return h("label", null, h("b", null, f.l), ta);
      })));
    add(box, wrap);
    add(foot, h("button", { class: "btn ghost noprint", onclick: () => print() }, "🖨 Распечатать"), h("span", { class: "sp" }),
      h("button", { class: "btn", onclick: () => {
        const filled = Object.values(p.board).filter(v => v && v.trim()).length;
        if (filled < 3) { toast("Заполните хотя бы 3 поля 🙂"); return; }
        next(0, 0);
      } }, "Готово ✓"));
  };

  RENDER.gift = (st, box, next, foot) => {
    box.querySelector("h3") && box.querySelector("h3").remove();
    const certOf = z => {
      const P = PRIZES[z.type];
      return [
        h("div", { class: "cert" },
          h("div", { class: "k" }, "Christmas English Advent Calendar"),
          h("div", { class: "t" }, "Gift Certificate"),
          h("div", null, "This certificate is presented to"),
          h("div", { class: "n" }, me.name),
          h("div", { class: "gift" }, h("div", null, P.e + " " + P.t, h("small", null, P.s))),
          h("div", null, "Код: ", h("b", { style: "font-size:20px;letter-spacing:2px" }, z.code)),
          h("div", { class: "from" }, "with love, leya.english"),
          h("div", { class: "seal" }, "🎁")),
        h("div", { class: "callout" }, "🎁 ", h("b", null, "Как получить подарок:"), " сделайте скриншот этого сертификата и пришлите его с кодом в личные сообщения группы. Преподаватель ответит и подберёт удобное время.")];
    };
    const done = h("button", { class: "btn gold", onclick: () => next(0, 0) }, "Забрать подарок ✓");
    const noLuck = () => [
      h("div", { class: "cert" },
        h("div", { class: "big-emoji" }, "❄️"),
        h("div", { class: "t" }, "Merry Christmas!"),
        h("div", { class: "n" }, me.name),
        h("p", { class: "lead" }, "В этот раз в коробке оказалась открытка, а не приз. Но главный подарок у вас уже есть: вы дошли с английским до самого Рождества!"),
        h("div", { class: "from" }, "with love, leya.english")),
      h("div", { class: "callout" }, "💛 Хотите заниматься английским с преподавателем? Напишите в личные сообщения группы — расскажем о занятиях.")];
    if (me.noGift) {
      add(box, noLuck());
      done.textContent = "Дальше ✓";
      add(foot, h("span", { class: "sp" }), done);
      return;
    }
    if (me.prize) {
      add(box, certOf(me.prize));
      add(foot, h("span", { class: "sp" }), done);
      return;
    }
    const stage = h("div", { style: "text-align:center" },
      h("div", { class: "big-emoji gift-box" }, "🎁"),
      h("p", { class: "lead" }, "Под ёлкой стоит коробка от преподавателя. Возможно, в ней спрятан подарок — одно из двух:"),
      h("div", { class: "gift", style: "display:grid;gap:8px;max-width:420px;margin:10px auto" },
        h("div", { class: "why" }, "🎟️ ", h("b", null, "скидка 10%"), " на занятие"),
        h("div", { class: "why" }, "🎓 ", h("b", null, "бесплатный урок"))),
      h("p", null, "Повезёт ли вам? Нажмите и узнайте!"));
    const openBtn = h("button", { class: "btn", onclick: () => {
      const z = drawGift();
      save();
      openBtn.remove();
      if (z) { stage.replaceWith(...certOf(z)); Music.fanfare(); burst(["🎁", "⭐", "🎄", "💝", "🎉"]); }
      else { stage.replaceWith(...noLuck()); done.textContent = "Дальше ✓"; burst(["❄️", "⭐", "✨"]); }
      add(foot, done);
    } }, "🎁 Открыть подарок");
    add(box, stage);
    add(foot, h("span", { class: "sp" }), openBtn);
  };

  RENDER.final = (st, box, next, foot) => {
    box.querySelector("h3") && box.querySelector("h3").remove();
    const dc = doneCount() + (me.days[31] && !me.days[31].done ? 1 : 0);
    const stars = starCount();
    add(box, 
      h("div", { class: "cert" },
        h("div", { class: "k" }, "25 Days of Christmas English Magic"),
        h("div", { class: "t" }, "Certificate of Achievement"),
        h("div", null, "This is to certify that"),
        h("div", { class: "n" }, me.name),
        h("div", { class: "lead" }, `has opened ${Math.min(dc, 25)} of 25 windows of the Christmas English Advent Calendar, collected ⭐ ${stars} stars and spoke English for 2 whole minutes!`),
        h("p", { style: "font-weight:800;color:var(--green)" }, "Happy New Year 2027! 🥂"),
        h("div", { class: "from" }, "leya.english"),
        h("div", { class: "seal" }, "🏆")),
      h("div", { class: "callout" }, "Сохраните сертификат скриншотом и поделитесь им в сообщениях группы — преподаватель будет рада! А ещё мы ждём вас на занятиях в новом году 💛"));
    burst(["🥂", "🎆", "⭐", "🎉"]);
    add(foot, h("button", { class: "btn ghost noprint", onclick: () => print() }, "🖨 Распечатать"), h("span", { class: "sp" }), h("button", { class: "btn gold", onclick: () => next(0, 0) }, "Ура! ✓"));
  };

  /* ════════ SNOW ════════ */
  (function snow() {
    const c = document.getElementById("snow"); if (!c) return;
    const x = c.getContext("2d");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W, H, flakes;
    function size() { W = c.width = innerWidth; H = c.height = innerHeight; }
    size(); addEventListener("resize", size);
    const n = reduce ? 25 : Math.min(110, Math.round(innerWidth / 9));
    flakes = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 0.8 + Math.random() * 2.6, s: 0.3 + Math.random() * 0.9, w: Math.random() * 6.28 }));
    function tick() {
      x.clearRect(0, 0, W, H);
      x.fillStyle = "rgba(255,255,255,.85)";
      for (const f of flakes) {
        f.y += f.s * (reduce ? 0.3 : 1); f.w += 0.01; f.x += Math.sin(f.w) * 0.4;
        if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
        x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.283); x.fill();
      }
      requestAnimationFrame(tick);
    }
    tick();
  })();

  /* ════════ START ════════ */
  if (TEST) document.body.prepend(h("div", { class: "testbar" }, "Режим проверки: все окошки открыты" + (FAKE ? " · дата " + FAKE : "")));
  else if (FAKE) document.body.prepend(h("div", { class: "testbar" }, "Режим проверки: дата " + FAKE));
  if (store.current && store.players[store.current]) { me = store.players[store.current]; renderHouse(); }
  else renderLogin();
})();
