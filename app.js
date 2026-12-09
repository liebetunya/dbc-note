(function () {
  "use strict";
  var state = { cat: "", q: "", data: null };
  var $ = function (id) { return document.getElementById(id); };
  var el = { chips: $("chips"), grid: $("grid"), meta: $("meta"), empty: $("empty"), q: $("q") };

  function fmt(sec) {
    if (typeof sec !== "number" || !sec) return "";
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    var p = function (n) { return String(n).padStart(2, "0"); };
    return h ? h + ":" + p(m) + ":" + p(s) : m + ":" + p(s);
  }
  function node(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function inCat(c) { return state.data.videos.filter(function (v) { return v.category === c; }); }

  function renderChips() {
    el.chips.replaceChildren();
    state.data.categories.forEach(function (c) {
      var b = node("button", "chip", c);
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", String(c === state.cat));
      b.appendChild(node("span", "n", String(inCat(c).length)));
      b.addEventListener("click", function () { state.cat = c; render(); });
      el.chips.appendChild(b);
    });
  }

  function card(v) {
    var a = node("a", "card");
    a.href = v.url; a.target = "_blank"; a.rel = "noopener";
    var t = node("div", "thumb");
    var img = node("img");
    img.src = "https://i.ytimg.com/vi/" + encodeURIComponent(v.id) + "/hqdefault.jpg";
    img.alt = ""; img.loading = "lazy";
    t.appendChild(img);
    t.appendChild(node("span", "pill", v.category));
    if (v.type === "live") t.appendChild(node("span", "badge", "라이브"));
    if (v.duration) t.appendChild(node("span", "dur", fmt(v.duration)));
    a.appendChild(t);
    var b = node("div", "body");
    b.appendChild(node("h2", "title", v.title));
    b.appendChild(node("p", "sub", v.channel));
    b.appendChild(node("p", "date", "업로드 " + (v.upload_date || "")));
    a.appendChild(b);
    return a;
  }

  function render() {
    renderChips();
    var all = inCat(state.cat);
    var q = state.q.trim().toLowerCase();
    var list = all.filter(function (v) {
      return !q || (v.title + " " + v.channel).toLowerCase().indexOf(q) !== -1;
    });
    // 카테고리 안 표시 순서: 명시적인 order(작을수록 위)를 먼저 따르고, 없으면 업로드일 최신순.
    list.sort(function (a, b) {
      var ao = typeof a.order === "number" ? a.order : Infinity;
      var bo = typeof b.order === "number" ? b.order : Infinity;
      if (ao !== bo) return ao < bo ? -1 : 1;
      return a.upload_date < b.upload_date ? 1 : a.upload_date > b.upload_date ? -1 : 0;
    });
    el.grid.replaceChildren.apply(el.grid, list.map(card));
    el.meta.textContent = state.cat + " · " + (q ? list.length + "개 검색됨 (전체 " + all.length + "개)" : all.length + "개");
    if (!list.length) {
      el.empty.hidden = false;
      el.empty.textContent = all.length ? "검색 결과가 없어요." : "아직 담긴 영상이 없어요. 영상이 생기면 여기에 보여요.";
    } else el.empty.hidden = true;
  }

  el.q.addEventListener("input", function () { state.q = el.q.value; render(); });

  fetch("data/videos.json?x=" + Date.now()).then(function (r) {
    if (!r.ok) throw new Error("fetch");
    return r.json();
  }).then(function (d) {
    state.data = d; state.cat = d.categories[0]; render();
  }).catch(function () {
    el.empty.hidden = false; el.empty.textContent = "영상을 불러오지 못했어요. 새로고침해 주세요.";
  });
})();
