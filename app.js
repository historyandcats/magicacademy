(function () {
  "use strict";

  /* ===== Факультеты ===== */
  var F = {
    chron: { name: "Летописцы", c: "#f36d15", img: "quill", motto: "Помним каждую дату", about: "Летописцы держат в голове всю хронологию: знают, что было раньше, а что позже, и никогда не путают века.", trial: "Испытание летописцев: даты событий" },
    maps:  { name: "Картографы", c: "#4a7bd8", img: "map", motto: "Знаем, где это было", about: "Картографы видят историю на карте: узнают схему с первого взгляда и знают, что скрывается за каждой цифрой.", trial: "Испытание картографов: карты ЕГЭ" },
    relic: { name: "Хранители реликвий", c: "#feac00", img: "chest", motto: "Бережём культуру", about: "Хранители реликвий знают храмы, иконы, книги и картины, их авторов и эпохи.", trial: "Испытание хранителей: памятники культуры" },
    strat: { name: "Стратеги", c: "#8a5ad6", img: "crown", motto: "Знаем, кто вершил историю", about: "Стратеги разбираются в людях эпохи: полководцах, правителях и тех, кто менял ход событий.", trial: "Испытание стратегов: события и участники" }
  };
  var ORDER = ["chron", "maps", "relic", "strat"];

  /* ===== Вопросы шляпы ===== */
  var SORT = [
    { q: "Ты открываешь учебник истории. С чего начнёшь?", a: [["С хронологической таблицы в конце", "chron"], ["С карт на форзаце", "maps"], ["С картинок и иллюстраций", "relic"], ["С портретов правителей", "strat"]] },
    { q: "Какой артефакт ты бы взял с собой в академию?", a: [["Перо, которое само пишет даты", "chron"], ["Компас, указывающий на любое сражение", "maps"], ["Ключ от любого музея", "relic"], ["Шахматы, которые подсказывают ход", "strat"]] },
    { q: "Друг спрашивает про Куликовскую битву. Что ты скажешь первым?", a: [["1380 год!", "chron"], ["Поле у Дона и Непрядвы", "maps"], ["Есть «Задонщина», о ней писали", "relic"], ["Дмитрий Донской против Мамая", "strat"]] },
    { q: "Твоё любимое место в замке академии?", a: [["Башня с огромными часами", "chron"], ["Обсерватория с телескопом", "maps"], ["Галерея со старинными портретами", "relic"], ["Зал совета у камина", "strat"]] },
    { q: "Какое задание ЕГЭ тебе ближе всего?", a: [["Расставить события по порядку", "chron"], ["Работа с картой", "maps"], ["Задания по культуре", "relic"], ["Соотнести события и участников", "strat"]] },
    { q: "Куда отправишься на каникулах?", a: [["В архив читать старые летописи", "chron"], ["В поход по местам сражений", "maps"], ["В Третьяковскую галерею", "relic"], ["На реконструкцию исторической битвы", "strat"]] },
    { q: "Что сварил бы в котле на зельеварении?", a: [["Зелье вечной памяти на даты", "chron"], ["Зелье поиска пути", "maps"], ["Зелье, оживляющее картины", "relic"], ["Зелье мудрого совета", "strat"]] },
    { q: "Каким ты видишь себя через десять лет?", a: [["Историком-хронистом", "chron"], ["Путешественником и археологом", "maps"], ["Хранителем музея", "relic"], ["Дипломатом или политологом", "strat"]] }
  ];

  var KEY = "kotomagia-v1", st = {};
  try { st = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { st = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  st.best = st.best || {}; st.pts = st.pts || 0;

  var app = document.getElementById("app"), Q = null;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function word(n, a, b, c) { var m = n % 10, h = n % 100; return (m === 1 && h !== 11) ? a : (m >= 2 && m <= 4 && (h < 10 || h >= 20)) ? b : c; }

  var HAT = '<svg class="hat" viewBox="0 0 260 240" aria-hidden="true"><defs><linearGradient id="hg" x1="0" x2="1"><stop offset="0" stop-color="#4a3019"/><stop offset=".45" stop-color="#8a6238"/><stop offset=".7" stop-color="#7a5430"/><stop offset="1" stop-color="#3e2814"/></linearGradient><linearGradient id="hb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f5a33"/><stop offset="1" stop-color="#3a2512"/></linearGradient><radialGradient id="hs" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs><ellipse cx="130" cy="214" rx="120" ry="20" fill="url(#hs)"/><path d="M14 196 C40 176 90 170 130 170 C175 170 222 176 246 194 C254 202 236 214 200 218 C160 223 100 223 60 218 C26 214 6 206 14 196Z" fill="url(#hb)"/><path d="M22 196 C60 186 200 184 238 194" fill="none" stroke="#a77b4b" stroke-width="3" opacity=".5"/><path d="M60 186 C70 150 78 120 92 92 C104 66 110 48 122 30 C132 16 150 8 168 12 C186 16 198 30 196 44 C194 54 184 58 176 52 C168 46 168 36 160 34 C150 34 146 46 148 62 C152 92 166 130 196 184 C160 176 98 176 60 186Z" fill="url(#hg)"/><path d="M160 34 C168 36 168 46 176 52 C184 58 194 54 196 44" fill="none" stroke="#2e1d0d" stroke-width="3" opacity=".6"/><path d="M84 112 C104 104 136 104 156 112" fill="none" stroke="#2e1d0d" stroke-width="5" stroke-linecap="round" opacity=".55"/><path d="M80 118 C104 112 138 112 160 120" fill="none" stroke="#b58a58" stroke-width="2" opacity=".4"/><path d="M98 70 C112 64 130 64 146 70" fill="none" stroke="#2e1d0d" stroke-width="4" stroke-linecap="round" opacity=".5"/><path d="M90 138 C98 130 110 130 116 138" fill="none" stroke="#1d1208" stroke-width="6" stroke-linecap="round"/><path d="M132 136 C140 128 152 128 158 136" fill="none" stroke="#1d1208" stroke-width="6" stroke-linecap="round"/><path class="mouth" d="M88 160 C104 150 140 148 164 158 C150 170 108 172 88 160Z" fill="#1d1208"/><path d="M96 160 C110 156 138 154 156 158" fill="none" stroke="#5a3b1e" stroke-width="2"/><rect x="132" y="80" width="24" height="18" rx="2" fill="#6e4b2a" transform="rotate(-8 144 89)"/><rect x="132" y="80" width="24" height="18" rx="2" fill="none" stroke="#d8b98c" stroke-width="1.5" stroke-dasharray="3 3" transform="rotate(-8 144 89)"/><path d="M66 180 C100 172 160 172 192 180" fill="none" stroke="#2e1d0d" stroke-width="6" opacity=".5"/></svg>';

  function crest(k, big) {
    var f = F[k];
    return '<span class="crest' + (big ? " big" : "") + '" style="--fc:' + f.c + '"><svg viewBox="0 0 100 116" aria-hidden="true"><path d="M50 4 L92 18 V58 C92 86 72 104 50 112 C28 104 8 86 8 58 V18Z" fill="var(--fc)" stroke="#fff" stroke-width="4"/><path d="M50 14 L82 25 V58 C82 80 67 95 50 102 C33 95 18 80 18 58 V25Z" fill="rgba(255,255,255,.18)"/></svg><img src="img/' + f.img + '.webp" alt=""></span>';
  }

  fetch("q.json").then(function (r) { return r.json(); }).then(function (d) { Q = d; route(); })
    .catch(function () { app.innerHTML = '<p class="loading">Свитки не загрузились. Обнови страницу.</p>'; });

  var view = "home", arg = null;
  function go(v, a) { view = v; arg = a; route(); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function route() {
    if (!Q) return;
    hud();
    if (view === "home") home(); else if (view === "sort") sortQ(); else if (view === "reveal") reveal(); else if (view === "fac") fac(); else if (view === "trial") trial(); else if (view === "tres") tres();
  }
  function hud() {
    document.getElementById("hud").innerHTML = (st.fac ? '<span class="pill">' + crest(st.fac) + F[st.fac].name + '</span>' : "") +
      '<span class="pill or"><b>' + st.pts + '</b> ' + word(st.pts, "очко", "очка", "очков") + '</span>';
  }

  var PROMO = '<aside class="promo"><img class="pr-cat" src="img/cat-gift.webp" alt=""><div class="pr-t"><span class="pr-tag">полугодовой курс</span><h3>С любого уровня до 90+ за 5 месяцев!</h3><p>Полугодовой курс по истории с января</p></div><a class="pr-btn" href="https://historyandcats.com/polugod?utm_source=game&utm_medium=sp&utm_term=iik" target="_blank" rel="noopener">Записаться</a></aside>';

  /* ===== Главная ===== */
  function home() {
    app.innerHTML =
      '<section class="hero">' +
        '<div class="h-txt"><span class="kicker">волшебная игра по истории</span><h1>Академия<em>котомагии</em></h1>' +
        '<p class="lead">Профессор Квакс приглашает тебя в академию юных историков. Надень волшебную шляпу: она ответит, на какой факультет ты попадёшь, а потом пройди испытание своего факультета.</p>' +
        '<div class="hbtns"><button class="btn" data-act="sort">' + (st.fac ? "Пройти распределение заново" : "Надеть шляпу") + '</button>' +
        (st.fac ? '<button class="btn ghost" data-act="fac">Мой факультет</button>' : '') + '</div></div>' +
        '<div class="prof">' + HAT + '<img class="kv" src="img/glasses.webp" alt="Профессор Квакс"><div class="desk"></div><img class="desk-b" src="img/books.webp" alt="" style="left:2%;width:110px"><img class="desk-b" src="img/hourglass.webp" alt="" style="right:4%;width:64px"><span class="candle c1"></span><span class="candle c2"></span><span class="candle c3"></span></div>' +
      '</section>' +
      '<h2 class="sec">Четыре факультета</h2>' +
      '<section class="facs">' + ORDER.map(function (k) {
        var f = F[k], b = st.best[k];
        return '<article class="fcard' + (st.fac === k ? " mine" : "") + '" style="--fc:' + f.c + '">' + crest(k) + '<h3>' + f.name + '</h3><p class="motto">«' + f.motto + '»</p><p>' + f.about + '</p>' +
          '<button class="btn sm" data-act="trial" data-k="' + k + '">' + (b != null ? "Испытание · рекорд " + b + "/10" : "Пройти испытание") + '</button></article>';
      }).join("") + '</section>' + PROMO;
  }

  /* ===== Распределение ===== */
  var sorting = null;
  function sortQ() {
    if (!sorting) sorting = { i: 0, s: { chron: 0, maps: 0, relic: 0, strat: 0 }, last: [] };
    var q = SORT[sorting.i];
    app.innerHTML =
      '<section class="sortbox">' +
        '<div class="sb-hat">' + HAT + '<div class="bubble">' + esc(q.q) + '</div></div>' +
        '<div class="sdots">' + SORT.map(function (_, k) { return '<i class="' + (k < sorting.i ? "past" : k === sorting.i ? "now" : "") + '"></i>'; }).join("") + '</div>' +
        '<div class="sopts">' + shuffle(q.a).map(function (a) { return '<button class="sopt" data-act="pick" data-f="' + a[1] + '">' + esc(a[0]) + '</button>'; }).join("") + '</div>' +
        '<p class="hint">Вопрос ' + (sorting.i + 1) + ' из ' + SORT.length + '. Отвечай честно — шляпа не ошибается.</p>' +
      '</section>';
  }
  function reveal() {
    var s = sorting.s, max = Math.max.apply(null, ORDER.map(function (k) { return s[k]; }));
    var top = ORDER.filter(function (k) { return s[k] === max; });
    var win = top.length > 1 ? (top.indexOf(sorting.last[sorting.last.length - 1]) > -1 ? sorting.last[sorting.last.length - 1] : top[0]) : top[0];
    st.fac = win; save(); sorting = null; hud();
    app.innerHTML = '<section class="sortbox thinking"><div class="sb-hat">' + HAT + '<div class="bubble">Хм… Непросто… Вижу любовь к истории… Пожалуй…</div></div><div class="dots3"><i></i><i></i><i></i></div></section>';
    setTimeout(function () { if (view === "reveal") go("fac", true); }, 2200);
  }

  /* ===== Факультет ===== */
  function fac() {
    var k = st.fac; if (!k) { go("home"); return; }
    var f = F[k];
    app.innerHTML =
      '<section class="facres' + (arg ? " boom" : "") + '" style="--fc:' + f.c + '">' +
        '<div class="fr-c">' + crest(k, true) + '</div>' +
        '<div class="fr-t"><span class="kicker">шляпа решила</span><h2>' + f.name + '!</h2><p class="motto">«' + f.motto + '»</p><p>' + f.about + '</p>' +
        '<div class="hbtns"><button class="btn" data-act="trial" data-k="' + k + '">' + f.trial + '</button><button class="btn ghost" data-act="share">Скопировать для друзей</button></div><p class="copied" id="copied"></p></div>' +
      '</section>' +
      '<h2 class="sec">Испытания других факультетов</h2>' +
      '<section class="others">' + ORDER.filter(function (x) { return x !== k; }).map(function (x) {
        return '<button class="ocard" style="--fc:' + F[x].c + '" data-act="trial" data-k="' + x + '">' + crest(x) + '<span><b>' + F[x].name + '</b><small>' + F[x].trial.split(": ")[1] + '</small></span></button>';
      }).join("") + '</section>' + PROMO;
  }

  /* ===== Испытание ===== */
  var T = null;
  function startTrial(k) {
    var pool = shuffle(Q[k]).slice(0, 10).map(function (q) {
      var idx = shuffle([0, 1, 2, 3]);
      return { q: q.q, row: q.row, img: q.img, cap: q.cap, o: idx.map(function (i) { return q.o[i]; }), c: idx.indexOf(q.c) };
    });
    T = { k: k, qs: pool, i: 0, ok: 0, ans: null };
    go("trial");
  }
  function trial() {
    if (!T) { go("home"); return; }
    var f = F[T.k], x = T.qs[T.i], a = T.ans;
    var row = x.row ? '<div class="scroll-row">' + x.row.map(function (c) { return '<div><small>' + esc(c.h) + '</small><b class="' + (c.v === "?" ? "gap" : "") + '">' + esc(c.v) + '</b></div>'; }).join("") + '</div>' : "";
    app.innerHTML =
      '<div class="bar" style="--fc:' + f.c + '"><button class="back" data-act="home">← Академия</button><div class="bmid">' + crest(T.k) + '<span><b>' + f.name + '</b><small>вопрос ' + (T.i + 1) + ' из ' + T.qs.length + '</small></span></div><div class="bsc"><b>' + T.ok + '</b><small>верно</small></div></div>' +
      '<article class="parch">' +
        '<p class="pq">' + esc(x.q) + '</p>' + (x.cap ? '<p class="pcap">' + esc(x.cap) + '</p>' : '') + (x.img ? '<a class="pmap" href="' + esc(x.img) + '" target="_blank" rel="noopener"><img src="' + esc(x.img) + '" alt="Историческая схема"><span>Открыть крупнее</span></a>' : '') + row +
        '<div class="popts">' + x.o.map(function (o, i) {
          var cls = a == null ? "" : i === x.c ? " right" : i === a ? " wrong" : " dim";
          return '<button class="po' + cls + '" data-act="ans" data-i="' + i + '"' + (a != null ? " disabled" : "") + '><b>' + "АБВГ"[i] + '</b><span>' + esc(o) + '</span></button>';
        }).join("") + '</div>' +
        (a != null ? '<div class="fb ' + (a === x.c ? "ok" : "no") + '"><img src="img/' + (a === x.c ? "cat-check" : "cat-dizzy") + '.webp" alt=""><div><b>' + (a === x.c ? "Верно! +10 очков" : "Заклинание не сработало") + '</b>' + (a === x.c ? "" : '<span>Правильный ответ: ' + esc(x.o[x.c]) + '</span>') + '</div><button class="btn" data-act="next">' + (T.i < T.qs.length - 1 ? "Дальше" : "Итоги") + '</button></div>' : '') +
      '</article>';
  }
  function rank(n) { return n >= 10 ? ["Архимаг истории", "cat-gift"] : n >= 8 ? ["Магистр", "cat-gift"] : n >= 5 ? ["Подмастерье", "cat-check"] : ["Первокурсник", "cat-books"]; }
  function tres() {
    var f = F[T.k], r = rank(T.ok);
    app.innerHTML =
      '<section class="facres" style="--fc:' + f.c + '"><div class="fr-c"><img class="rk" src="img/' + r[1] + '.webp" alt=""></div>' +
      '<div class="fr-t"><span class="kicker">' + f.trial + '</span><h2>' + T.ok + ' из 10</h2><p class="motto">Звание: ' + r[0] + '</p><p>Ты принёс ' + T.ok * 10 + ' ' + word(T.ok * 10, "очко", "очка", "очков") + ' в копилку. Рекорд по этому испытанию: ' + st.best[T.k] + ' из 10.</p>' +
      '<div class="hbtns"><button class="btn" data-act="trial" data-k="' + T.k + '">Ещё раз</button><button class="btn ghost" data-act="' + (st.fac ? "fac" : "home") + '">К факультетам</button></div></div></section>' + PROMO;
  }

  /* ===== События ===== */
  document.addEventListener("click", function (e) {
    if (e.target.closest("#home")) { e.preventDefault(); go("home"); return; }
    var t = e.target.closest("[data-act]"); if (!t || t.disabled) return;
    var a = t.dataset.act;
    if (a === "home") go("home");
    else if (a === "sort") { sorting = null; go("sort"); }
    else if (a === "fac") go("fac", false);
    else if (a === "pick") {
      sorting.s[t.dataset.f]++; sorting.last.push(t.dataset.f); sorting.i++;
      if (sorting.i >= SORT.length) go("reveal"); else sortQ();
    }
    else if (a === "trial") startTrial(t.dataset.k);
    else if (a === "ans") {
      var i = +t.dataset.i, x = T.qs[T.i]; T.ans = i;
      if (i === x.c) { T.ok++; st.pts += 10; save(); hud(); }
      var y = window.scrollY; trial(); window.scrollTo(0, y);
    }
    else if (a === "next") {
      T.ans = null; T.i++;
      if (T.i >= T.qs.length) { st.best[T.k] = Math.max(st.best[T.k] || 0, T.ok); save(); go("tres"); } else go("trial");
    }
    else if (a === "share") {
      var txt = "Волшебная шляпа Академии котомагии отправила меня на факультет «" + F[st.fac].name + "»! А куда попадёшь ты? Игра от «История и котики»: " + location.href.split("#")[0];
      var done = function () { var c = document.getElementById("copied"); if (c) c.textContent = "Скопировано! Отправь друзьям."; };
      try { navigator.clipboard.writeText(txt).then(done, function () { var c = document.getElementById("copied"); if (c) c.textContent = txt; }); } catch (err) { var c = document.getElementById("copied"); if (c) c.textContent = txt; }
    }
  });

  /* ===== Летающие заклинания (лёгкая версия) ===== */
  (function () {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var cv = document.getElementById("fx"); if (!cv || !cv.getContext) return;
    var cx = cv.getContext("2d"), W, H, bolt = null, sparks = [], running = false;
    var COL = ["#feac00", "#f36d15", "#b9a4ff", "#7fd1ff"], SPR = {};
    COL.forEach(function (c) {
      var s = document.createElement("canvas"); s.width = s.height = 48; var g = s.getContext("2d");
      var r = g.createRadialGradient(24, 24, 0, 24, 24, 24); r.addColorStop(0, "#fff"); r.addColorStop(.25, c); r.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = r; g.fillRect(0, 0, 48, 48); SPR[c] = s;
    });
    function size() { W = innerWidth; H = innerHeight; cv.width = W; cv.height = H; }
    size(); addEventListener("resize", size);
    function launch() {
      if (!document.hidden && !bolt) {
        var left = Math.random() < .5;
        bolt = { x: left ? -30 : W + 30, y: H * (.1 + Math.random() * .6), tx: left ? W + 30 : -30, ty: H * (.1 + Math.random() * .7), t: 0, sp: .008 + Math.random() * .005, c: COL[Math.floor(Math.random() * COL.length)], w: Math.random() * 6.28, a: 30 + Math.random() * 50 };
        if (!running) { running = true; requestAnimationFrame(tick); }
      }
      setTimeout(launch, 6000 + Math.random() * 6000);
    }
    setTimeout(launch, 2500);
    function tick() {
      cx.clearRect(0, 0, W, H);
      if (bolt) {
        var b = bolt; b.t += b.sp;
        var x = b.x + (b.tx - b.x) * b.t, y = b.y + (b.ty - b.y) * b.t + Math.sin(b.t * 9 + b.w) * b.a;
        if (sparks.length < 60) sparks.push({ x: x, y: y, vx: (Math.random() - .5), vy: (Math.random() - .5) + .3, l: 1, c: b.c });
        cx.globalAlpha = 1; cx.drawImage(SPR[b.c], x - 24, y - 24);
        if (b.t >= 1) bolt = null;
      }
      for (var j = sparks.length - 1; j >= 0; j--) {
        var s = sparks[j]; s.x += s.vx; s.y += s.vy; s.l -= .025;
        if (s.l <= 0) { sparks.splice(j, 1); continue; }
        var r = 14 * s.l; cx.globalAlpha = s.l; cx.drawImage(SPR[s.c], s.x - r / 2, s.y - r / 2, r, r);
      }
      cx.globalAlpha = 1;
      if (bolt || sparks.length) requestAnimationFrame(tick); else { running = false; cx.clearRect(0, 0, W, H); }
    }
  })();

  /* ===== Звёзды (рисуются один раз) ===== */
  (function () {
    var cv = document.getElementById("sky"); if (!cv || !cv.getContext) return;
    var cx = cv.getContext("2d"), S = [];
    for (var i = 0; i < 140; i++) S.push({ x: Math.random(), y: Math.random() * .75, r: .5 + Math.random() * 1.5, a: .35 + Math.random() * .6 });
    function draw() {
      var W = innerWidth, H = innerHeight; cv.width = W; cv.height = H;
      for (var i = 0; i < S.length; i++) { var s = S[i]; cx.globalAlpha = s.a; cx.fillStyle = i % 9 ? "#fff" : "#feac00"; cx.beginPath(); cx.arc(s.x * W, s.y * H, s.r, 0, 6.283); cx.fill(); }
    }
    draw(); var t; addEventListener("resize", function () { clearTimeout(t); t = setTimeout(draw, 200); });
  })();
})();
