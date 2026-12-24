(function () {
"use strict";
var $ = function (id) { return document.getElementById(id); }, all = function (q) { return [].slice.call(document.querySelectorAll(q)); };
var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;

/* ============ words ============ */
var EN = {
  award: "Hackathon gold, 1st of 23 teams",
  nogl: "The 3D view could not open here. The numbers still work.",
  try_h: "Run a worn battery less, <br>keep more",
  try_p: "Bidding for a Jeju virtual power plant, with failure risk priced in.",
  s_g: "Power sales", s_r: "Expected damage", s_n: "What is left",
  sl_p0: "Failure risk", sl_smp: "Power price", sl_temp: "Outside temp",
  b_why: "Why it matters", b_eq: "See the math", b_play: "Replay demo",
  flow_h: "AI proposes, code&nbsp;computes, a&nbsp;person&nbsp;decides",
  key_ai: "Ball: AI", key_code: "Box: code", key_man: "Figure: person",
  roles_h: "I led the team and designed the system",
  mine_h: "What I designed",
  mine_1: "The architecture: data flow, checks and retry gate",
  mine_2: "Topic and problem: the blind spot in Jeju VPP trading",
  mine_3: "The net-profit objective and the failure multiplier",
  mine_4: "The checking loop: two AI reviews, a recalculation, one retry. <b>Most of my time went here</b>",
  mine_5: "The look of the scenario-evidence viewer",
  mine_6: "Running the project and presenting it",
  team_h: "What my teammates built",
  team_1: "The working n8n nodes",
  team_2: "The code for the Slack notification screen",
  team_3: "The pipeline that brings in outside data",
  next_h: "Designed with room to grow",
  res_h: "First of 23 teams, gold prize", res_p: "Korea University × Upstage Energy AI Hackathon",
  f1_t: "Team", f1_d: "AI-Harubang, three people",
  f2_t: "Majors", f2_d: "Mechanical Engineering, Electrical & Electronic Engineering, Health & Environmental Sciences",
  f3_t: "My role", f3_d: "Team lead, system architecture",
  f4_t: "Built with",
  ft_back: "More in the Workshop →",
  t_try: "Try it", t_flow: "Process", t_roles: "Roles", t_next: "Next", t_result: "Result"
};
/* words written by script */
var W = {
  ko: {
    al: { prev: "이전", next: "다음", close: "닫기", tabs: "보기" }, rec: "추천", stop: "정지", fail: "이 출력의 고장확률", unit: "한 칸 10만원", plan: "제 설계", build: "팀원 구현",
    demo: ["튼튼한 배터리는 100%가 가장 많이 남습니다.", "지치면 100%는 고장 비용이 수익을 삼킵니다.", "그래서 70%로 낮춰 입찰합니다."],
    best: function (r) { return "지금은 " + r + "%로 돌릴 때 가장 많이 남습니다."; },
    less: function (s, r, d) { return s + "%는 " + r + "%보다 " + d + " 덜 남습니다."; },
    loss: function (s) { return s + "%로 돌리면 번 돈보다 고장 비용이 큽니다."; },
    who: { code: "코드", ai: "AI", man: "사람" },
    st: ["데이터 수집", "고장확률", "출력 제안", "손익 계산", "교차 검토", "재계산 대조", "재시도 게이트", "사람 승인"],
    flow: [
      ["데이터를 자동으로 모읍니다", "전력 가격(SMP), 제주 날씨(기온·하늘상태·풍속), 배터리 센서 값(온도·전압·C-rate)을 가져옵니다."],
      ["고장확률을 냅니다", "온도·진동·전류·압력을 0.35, 0.35, 0.15, 0.15로 더해 계산합니다. 심각한 신호가 하나라도 있으면 최소 0.75로 올립니다."],
      ["검토할 출력을 제안합니다", "LLM이 살펴볼 만한 출력 비율을 고릅니다. 숫자는 직접 계산하지 않고 다음 단계로 넘깁니다."],
      ["후보마다 손익을 계산합니다", "판매 수익에서 고장 비용을 뺀 순이익을 코드가 직접 냅니다. 체험 탭의 계산이 바로 이 단계입니다."],
      ["두 AI가 따로 검토합니다", "안전 담당은 정비기록, 고장 신호, 운전환경, 시나리오 순으로 봅니다. 재무 담당은 이미 계산된 숫자만 인용합니다."],
      ["처음부터 다시 계산해 맞춰 봅니다", "같은 공식으로 따로 계산해 1원 넘게 어긋나면 반려합니다. 응답 형식, 물리적 타당성, 후보 다양성도 함께 확인합니다."],
      ["다시 묻는 건 한 번뿐입니다", "반려되면 AI가 한 번 더 제안합니다. 그래도 통과하지 못하면 그대로 사람에게 넘깁니다. AI 검증도 완벽하지 않다고 보고 정한 한도입니다."],
      ["운영자가 승인합니다", "Slack 카드로 A, B, C 시나리오를 받아 한 번 눌러 승인합니다. 결과는 Google Sheets에 자동으로 기록됩니다."]
    ],
    next: [
      ["“5도 더 오르면?” 하고 묻기", function (a, b) { return "지금은 슬라이더로 바꾸지만, 말로 물으면 바로 다시 계산하는 구조로 넓힐 수 있습니다. 바깥 기온이 " + a.t + "℃에서 " + b.t + "℃가 되면 100% 출력의 고장확률은 " + pct(a.f) + "에서 " + pct(b.f) + "로 오릅니다."; }],
      ["고장 예측 모델 갈아 끼우기", "지금 배수 함수는 70% 출력의 고장확률이 정격의 약 11%라는 가정 하나로 만든 근사식입니다. 따로 떼어 둔 부품이라 실측 열화모델이나 딥러닝 모델로 바꿔 비교할 수 있습니다."],
      ["운영자의 선택에서 배우기", "운영자가 실제로 고른 출력을 쌓으면, 그 사람과 설비의 위험 성향에 맞춰 AI 제안을 조정할 수 있습니다."]
    ],
    why_h: "왜 필요했나",
    why: "<p>제주는 태양광과 풍력 비중이 높습니다. 전기가 남으면 발전을 강제로 멈추는 <b>출력제어</b>가 잦고, 국내에서 가장 먼저 가상발전소(VPP) 거래 시범 시장이 열렸습니다.</p><p>그런데 기존 거래 방식은 설비가 언제나 <b>100%&nbsp;정상</b>이라고 가정합니다. 전력 가격(SMP)이 오르면 배터리(ESS)를 무리하게 돌리고, 과열과 작은 이상을 놓쳐 빠르게 상합니다.</p><p>고장이 나면 정비비와 계약 불이행 페널티가 듭니다. 며칠 치 판매 이익이 한 번에 사라질 수 있습니다. 그래서 고장 위험을 수익과 같은 저울에 올렸습니다.</p>",
    eq_h: "계산식",
    eq_wait: "수식을 불러오는 중입니다.", eq_fail: "수식을 불러오지 못했습니다. 연결을 확인하고 창을 닫았다가 다시 열어 주세요.",
    eq_in: function (r) { return "LLM이 아니라 코드가 계산합니다. 초록색 줄은 지금 추천하는 <b>" + r + "% 출력</b>을 넣은 결과입니다."; },
    eq_t: ["더위 보정", "출력에 따른 고장확률 배수", "조정된 고장확률", "판매 수익과 고장 비용", "순이익"],
    eq_key: function () { return "정비비 " + won(VG.REPAIR_COST) + "과 계약 불이행 페널티 " + won(VG.PENALTY_COST) + ", 정격 " + VG.RATED_KW.toLocaleString("ko-KR") + " kW, 하루 " + VG.DAILY_HOURS + "시간을 씁니다."; },
    eq_rule: function (a, b) { return "실제 워크플로우는 고장 비용이 수익의 " + a + "%를 넘으면 “질 낮은 순이익”으로, 후보 사이 간격이 " + b + "%p보다 좁으면 “다양성 부족”으로 반려합니다."; }
  },
  en: {
    al: { prev: "Previous", next: "Next", close: "Close", tabs: "Views" }, rec: "Best", stop: "Stop", fail: "Failure chance", unit: "One block is ₩100k", plan: "My design", build: "Teammates’ build",
    demo: ["Healthy battery: 100% leaves the most.", "Worn out: damage eats what 100% earns.", "So the bid drops to 70%."],
    best: function (r) { return "Right now, " + r + "% output leaves the most."; },
    less: function (s, r, d) { return s + "% leaves " + d + " less than " + r + "%."; },
    loss: function (s) { return "At " + s + "%, damage costs more than sales."; },
    who: { code: "Code", ai: "AI", man: "Person" },
    st: ["Collect data", "Failure risk", "Propose", "Profit math", "Two reviews", "Recalculate", "Retry gate", "Approve"],
    flow: [
      ["Data arrives on its own", "The power price (SMP), Jeju weather (temperature, sky, wind) and battery sensors (temperature, voltage, C-rate)."],
      ["Failure risk is scored", "Temperature, vibration, current and pressure are weighted 0.35, 0.35, 0.15 and 0.15. A single critical signal lifts the result to at least 0.75."],
      ["An LLM suggests output levels", "It picks which output ratios deserve a look. It never does the arithmetic; that belongs to the next step."],
      ["Code works out each profit", "Sales minus expected damage, for every candidate. This is the same calculation as the Try it tab."],
      ["Two AIs review separately", "The safety reviewer weighs maintenance records, then failure signals, operating conditions and the scenario. The finance reviewer may only quote numbers already computed."],
      ["Everything is recalculated", "The same formula runs again independently. A gap of more than 1 won is rejected. Response format, physical limits and variety of candidates are checked too."],
      ["Only one retry", "After a rejection the AI proposes once more. If that fails as well, the case goes to a person as it stands, because AI checking is not perfect either."],
      ["An operator approves", "Scenarios A, B and C arrive as a Slack card. One click approves, and the choice is logged to Google Sheets."]
    ],
    next: [
      ["Ask “what if it gets 5 degrees hotter?”", function (a, b) { return "Today you move sliders. The design extends to plain questions with an instant recalculation. Going from " + a.t + "℃ to " + b.t + "℃ outside raises the failure chance at 100% output from " + pct(a.f) + " to " + pct(b.f) + "."; }],
      ["Swap the failure model", "Today’s multiplier is an approximation from one assumption: failure probability at 70% output is about 11% of that at full power. It is a separate part, so a measured degradation model or a deep-learning one can take its place and be compared."],
      ["Learn from the operator", "Logging which output people actually pick would let the AI’s proposals fit that operator’s and that equipment’s appetite for risk."]
    ],
    why_h: "Why it matters",
    why: "<p>Jeju runs on a large share of solar and wind. When there is too much power, generation is forcibly stopped (<b>curtailment</b>), and this happens often. It was also the first region in Korea to open a pilot market for virtual power plant (VPP) trading.</p><p>Existing trading logic assumes the equipment is always <b>100% healthy</b>. When the power price (SMP) rises, it pushes the battery (ESS) hard, misses overheating and small faults, and wears it out fast.</p><p>A breakdown costs repairs plus a penalty for undelivered power, and can wipe out days of profit at once. So this system puts failure risk on the same scale as revenue.</p>",
    eq_h: "The math",
    eq_wait: "Loading the equations.", eq_fail: "The equations did not load. Check your connection, then close and reopen this window.",
    eq_in: function (r) { return "This is computed by code, not by an LLM. The green lines use the output recommended right now, <b>" + r + "%</b>."; },
    eq_t: ["Heat correction", "Failure multiplier by output", "Adjusted failure probability", "Sales and expected damage", "Net profit"],
    eq_key: function () { return "Inputs: repair " + won(VG.REPAIR_COST) + ", non-delivery penalty " + won(VG.PENALTY_COST) + ", rated " + VG.RATED_KW.toLocaleString("en-US") + " kW, " + VG.DAILY_HOURS + " hours a day."; },
    eq_rule: function (a, b) { return "The real workflow rejects a candidate as “low-quality profit” when expected damage passes " + a + "% of sales, and as “not diverse enough” when candidates sit less than " + b + " percentage points apart."; }
  }
};
var WHO = ["code", "code", "ai", "code", "ai", "code", "code", "man"], NODE = ["", "PHM Engine", "Strategy Proposer", "Trade-off Optimization Engine", "Safety × Financial Reviewer", "", "", "Human-in-the-Loop"];

/* language: ?lang= > last choice > browser */
var lang = (function () {
  var q = new URLSearchParams(location.search).get("lang");
  if (q === "ko" || q === "en") return q;
  try { var v = localStorage.getItem("vpp_lang"); if (v === "ko" || v === "en") return v; } catch (e) {}
  return (navigator.language || "").toLowerCase().indexOf("ko") === 0 ? "ko" : "en";
})();
function T() { return W[lang]; }
function loc() { return lang === "en" ? "en-US" : "ko-KR"; }
function num(n, d) { return Number(n).toLocaleString(loc(), { maximumFractionDigits: d === undefined ? 2 : d }); }
function pct(n) { return (n * 100).toFixed(1) + "%"; }
function won(n) { var a = Math.round(n), s = a < 0 ? "−" : ""; a = Math.abs(a).toLocaleString(loc()); return s + (lang === "en" ? "₩" + a : a + "원"); }
function short(n) { var a = Math.round(n), s = a < 0 ? "−" : ""; a = Math.abs(a); return s + (lang === "en" ? "₩" + num(a / 1000, 0) + "k" : (a / 10000).toFixed(1) + "만원"); }

/* ============ state ============ */
var elP0 = $("s_p0"), elSmp = $("s_smp"), elTemp = $("s_temp"), view = $("view"), over = $("over"), app = $("app");
var tab = "try", pick = null, D, best, COLS, scene = null, flowAt = 0, nextAt = 0, tour = null, tourAt = -1, hotter = false;
var tags = { col: [], stn: [], tier: [] }, fail, unit;

function el(tag, cls, parent) { var o = document.createElement(tag); if (cls) o.className = cls; parent.appendChild(o); return o; }
function at(o, x, y) { o.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)"; }
function calc() { D = VG.compute(hotter ? parseFloat(elTemp.value) + 5 : elTemp.value, elSmp.value, elP0.value); best = VG.pickBest(D); COLS = D.scenarios.slice().reverse(); }
function selected() { return pick === null ? COLS.indexOf(best) : pick; }
function glue(s) { return s.replace(/%(?=[가-힣])/g, "%\u2060"); }                // keep the particle with its percent sign
function P(r) { return Math.round(r * 100); }

function renderTry() {
  calc();
  var sel = selected(), s = COLS[sel], t = T(), b = COLS.indexOf(best);
  $("v_p0").textContent = parseFloat(elP0.value).toFixed(1) + "%"; $("v_temp").textContent = parseFloat(elTemp.value).toFixed(1) + "℃"; $("v_smp").textContent = lang === "en" ? "₩" + elSmp.value + "/kWh" : elSmp.value + "원/kWh";
  $("o_g").textContent = won(s.gross); $("o_r").textContent = (Math.round(s.riskCost) > 0 ? "−" : "") + won(s.riskCost); $("o_n").textContent = won(s.net); $("o_n").classList.toggle("neg", s.net < 0);
  var say = tourAt >= 0 ? t.demo[tourAt] : sel === b ? t.best(P(best.ratio)) : s.net < 0 ? t.loss(P(s.ratio)) : t.less(P(s.ratio), P(best.ratio), short(best.net - s.net));
  say = glue(say); if ($("cap").textContent !== say) $("cap").textContent = say;
  COLS.forEach(function (c, i) {
    var o = tags.col[i], v = o.firstChild; o.classList.toggle("best", i === b); o.setAttribute("aria-pressed", i === sel);
    v.textContent = c.ratio ? short(c.net) : ""; v.classList.toggle("neg", c.net < 0); o.lastChild.textContent = c.ratio ? P(c.ratio) + "%" : t.stop;
  });
  fail.innerHTML = (tab === "next" ? "<b>" + num(D.t, 1) + "℃</b><br>" : "") + t.fail + " <b>" + pct(s.adjFail) + "</b>"; fail.classList.toggle("hot", s.adjFail >= .1); unit.textContent = t.unit;
  if (scene) scene.setTry(COLS, sel, b);
}

/* labels follow the model */
function place(v) {
  var i, o, q, w = view.clientWidth;
  if (v === "try") {
    for (i = 0; i < 4; i++) { q = scene.column(i); o = tags.col[i]; var top = Math.min(q.top[1], q.base[1] - 40) - 22; o.style.width = q.w.toFixed(0) + "px"; o.style.height = (q.base[1] - top + 24).toFixed(0) + "px"; at(o, q.top[0] - q.w / 2, top); o.lastChild.style.top = (q.base[1] - top - 11).toFixed(0) + "px"; }
    q = scene.battery(); at(fail, Math.max(12, q[0] - fail.offsetWidth / 2), Math.max(0, q[1] - 16 - fail.offsetHeight)); at(unit, w < 700 ? 20 : 40, view.clientHeight - (w < 700 ? 26 : 60));
  } else if (v === "flow") {
    for (i = 0; i < 8; i++) { q = scene.station(i); o = tags.stn[i]; at(o, Math.max(2, Math.min(w - o.offsetWidth - 2, q[0] - o.offsetWidth / 2)), q[1] - 22); }
  } else if (v === "roles") {
    for (i = 0; i < 2; i++) { q = scene.tier(i); at(tags.tier[i], Math.max(14, q[0]), Math.min(view.clientHeight - 22, q[1] + 2)); }
  }
}

/* ============ decks ============ */
function deck(box, list, who) {
  box.textContent = "";
  list.forEach(function (d, i) {
    var o = el("div", "", box); if (who) { var w = el("p", "who k-" + who[i], o); w.textContent = T().who[who[i]]; if (NODE[i]) el("span", "", w).textContent = NODE[i]; }
    el("h3", "", o).textContent = d[0]; el("p", "", o).textContent = glue(typeof d[1] === "function" ? d[1].apply(null, hotPair()) : d[1]);
  });
}
function hotPair() { var a = VG.compute(elTemp.value, elSmp.value, elP0.value), b = VG.compute(parseFloat(elTemp.value) + 5, elSmp.value, elP0.value); return [a, b].map(function (d) { return { t: num(d.t, 1), f: d.scenarios[0].adjFail }; }); }
function mark(box, i) { [].forEach.call(box.children, function (o, k) { o.classList.toggle("on", k === i); o.setAttribute("aria-hidden", k !== i); }); }
function goFlow(i) {
  flowAt = (i + 8) % 8; mark($("flowdeck"), flowAt); $("flowpos").textContent = (flowAt + 1) + " / 8";
  tags.stn.forEach(function (o, k) { o.classList.toggle("on", k === flowAt); o.setAttribute("aria-pressed", k === flowAt); });
  if (scene && tab === "flow") scene.setFlow(flowAt, "flow");
}
var hotTimer = 0;
function goNext(i) {
  nextAt = (i + 3) % 3; mark($("nextdeck"), nextAt); $("nextpos").textContent = (nextAt + 1) + " / 3"; clearInterval(hotTimer); hotter = false;
  if (tab !== "next") return;
  showView(nextAt === 0 ? "try" : "flow");
  if (nextAt === 1) tags.stn[0].hidden = true;                                // the lifted part passes in front of this label
  if (nextAt === 0) { pick = 3; renderTry(); hotTimer = setInterval(function () { hotter = !hotter; renderTry(); }, 2600); }
  else if (scene) { scene.setFlow(nextAt === 1 ? 3 : 7, nextAt === 1 ? "swap" : "learn"); tags.stn.forEach(function (o, k) { o.classList.toggle("on", nextAt === 1 ? k === 3 : k === 7 || k === 2); }); }
}

/* ============ views and tabs ============ */
var shown = "";
function showView(v) {
  tags.col.concat([fail, unit]).forEach(function (o) { o.hidden = v !== "try"; }); tags.stn.forEach(function (o) { o.hidden = v !== "flow"; }); tags.tier.forEach(function (o) { o.hidden = v !== "roles"; });
  if (!scene || shown === v) return; shown = v; view.classList.add("swap"); scene.show(v); requestAnimationFrame(function () { requestAnimationFrame(function () { view.classList.remove("swap"); }); });
}
var TABS = ["try", "flow", "roles", "next", "result"];
function openTab(name) {
  tab = TABS.indexOf(name) < 0 ? "try" : name; app.dataset.tab = tab; clearInterval(hotTimer); hotter = false;
  TABS.forEach(function (n) { $("p-" + n).hidden = n !== tab; });
  all("#tabs a").forEach(function (a) { if (a.dataset.tab === tab) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  if (tab !== "next") { showView(tab); size(); }
  if (tab === "try") { pick = tour ? pick : null; renderTry(); if (tour) tourStep(); } else pauseTour();
  if (tab === "flow") { goFlow(flowAt); playFlow(); } else clearTimeout(flowTimer);
  if (tab === "roles" && scene) scene.setFlow(0, "roles");
  if (tab === "next") { deck($("nextdeck"), T().next); goNext(nextAt); size(); }
}
window.addEventListener("hashchange", function () { openTab(location.hash.slice(1)); });

/* ============ demonstration that plays by itself ============ */
var flowTimer = 0, flowAuto = !reduce, tourTimer = 0, tourRaf = 0;
function playFlow() { clearTimeout(flowTimer); if (!flowAuto) return; flowTimer = setTimeout(function () { if (!document.hidden) goFlow(flowAt + 1); playFlow(); }, 6500); }
function stopFlow() { flowAuto = false; clearTimeout(flowTimer); }

function slide(to, ms, then) {
  var from = parseFloat(elP0.value), t0 = performance.now(); cancelAnimationFrame(tourRaf);
  (function f(now) { var k = Math.min(1, Math.max(0, (now - t0) / ms)), e = k * k * (3 - 2 * k); elP0.value = (from + (to - from) * e).toFixed(1); renderTry(); if (k < 1) tourRaf = requestAnimationFrame(f); else then(); })(t0);
}
function wait(ms, fn) { clearTimeout(tourTimer); tourTimer = setTimeout(function () { if (tour) fn(); }, ms); }
function tourStep() {                                                        // healthy → worn → bid lowered → healthy
  if (tourAt <= 0) { tourAt = 0; pick = 3; renderTry(); wait(3000, function () { tourAt = 1; slide(15, 2800, function () { wait(2600, function () { tourAt = 2; tourStep(); }); }); }); }
  else if (tourAt === 1) { slide(15, 1600, function () { wait(2000, function () { tourAt = 2; tourStep(); }); }); }
  else { pick = null; renderTry(); wait(4600, function () { tourAt = 0; pick = 3; slide(4.1, 1500, tourStep); }); }
}
function pauseTour() { clearTimeout(tourTimer); cancelAnimationFrame(tourRaf); }
function startTour() { elP0.value = 4.1; elSmp.value = 142; elTemp.value = 31.4; tour = true; tourAt = 0; if (reduce) { tour = null; tourAt = -1; elP0.value = 15; pick = null; renderTry(); return; } $("b_play").style.visibility = "hidden"; tourStep(); }
function stopTour() { if (!tour) return; tour = null; tourAt = -1; pauseTour(); $("b_play").style.visibility = ""; renderTry(); }

/* ============ sheet: background and equations ============ */
var sheet = $("sheet"), kind = "", mj = null;
function openSheet(k) { stopTour(); kind = k; fillSheet(); if (!sheet.open) sheet.showModal(); $("sheet_in").scrollTop = 0; }
function fillSheet() {
  var t = T(), box = $("sheet_in"); if (mj && window.MathJax.typesetClear) window.MathJax.typesetClear([box]); box.classList.remove("wait");
  if (kind === "why") { $("sheet_h").textContent = t.why_h; box.innerHTML = t.why; return; }
  $("sheet_h").textContent = t.eq_h; box.innerHTML = equations(); box.classList.add("wait"); $("eqs").textContent = t.eq_wait;
  loadMath().then(function () { return window.MathJax.typesetPromise([box]); }).then(function () { box.classList.remove("wait"); if ($("eqs")) $("eqs").textContent = ""; })
    .catch(function (e) { console.error("MathJax", e); mj = null; if ($("eqs")) $("eqs").textContent = T().eq_fail; });
}
function loadMath() {                                                        // only when someone opens the equations
  if (mj) return mj;
  window.MathJax = { startup: { typeset: false }, options: { enableMenu: false } };
  mj = new Promise(function (ok, no) { var s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/mathjax/3.2.2/es5/tex-mml-chtml.min.js"; s.onload = function () { window.MathJax.startup.promise.then(ok, no); }; s.onerror = function () { s.remove(); no(new Error("load")); }; document.head.appendChild(s); });
  return mj;
}
function wonM(n) { return num(Math.round(n), 0) + (lang === "en" ? "\\ \\text{KRW}" : "\\text{원}"); }
function equations() {
  var t = T(), ex = best, r = ex.ratio, fm = VG.failMult(r), d = D, tt = t.eq_t;
  function step(i, eq, sub) { var nc = function (x) { return x.replace(/(\d),(?=\d)/g, "$1{,}"); }; return "<h3>" + tt[i] + "</h3>" + eq.map(function (x) { return '<div class="eq">\\[' + nc(x) + "\\]</div>"; }).join("") + sub.map(function (x) { return '<div class="eq sub">\\[\\begin{aligned}' + nc(x) + "\\end{aligned}\\]</div>"; }).join(""); }
  return "<p>" + t.eq_in(P(r)) + '</p><p id="eqs" role="status"></p>' +
    step(0, ["h = 1 + \\max(0,\\ T_{amb}-25)\\times 0.01"], ["h &= 1+\\max(0,\\ " + num(d.t) + "-25)\\times0.01 \\\\ &= " + num(d.h, 4)]) +
    step(1, ["M(r) = e^{K(r-1)},\\quad K = " + VG.K_FAILURE], ["M(" + r + ") &= e^{" + VG.K_FAILURE + "(" + r + "-1)} = " + num(fm, 4)]) +
    step(2, ["p(r) = \\min(1,\\ p_0\\cdot M(r)\\cdot h)"], ["p(" + r + ") &= \\min(1,\\ " + num(d.p0, 4) + "\\times" + num(fm, 4) + "\\times" + num(d.h, 4) + ") \\\\ &= " + num(ex.adjFail, 4)]) +
    step(3, ["G(r)=r\\cdot C_{rated}\\cdot H\\cdot P_{SMP}", "R(r)=p(r)\\cdot(C_{repair}+C_{penalty})"], ["G(" + r + ") &= " + r + "\\times" + VG.RATED_KW + "\\times" + VG.DAILY_HOURS + "\\times" + num(d.smp) + " \\\\ &= " + wonM(ex.gross), "R(" + r + ") &= " + num(ex.adjFail, 4) + "\\times" + num(VG.TOTAL_RISK_COST, 0) + " \\\\ &= " + wonM(ex.riskCost)]) +
    step(4, ["\\Pi(r)=G(r)-R(r)"], ["\\Pi(" + r + ") &= " + wonM(ex.gross) + " - " + wonM(ex.riskCost) + " \\\\ &= " + wonM(ex.net)]) +
    "<p>" + t.eq_key() + "</p><p>" + t.eq_rule(Math.round(VG.RISK_RATIO_THRESHOLD * 100), VG.MIN_GAP * 100) + "</p>";
}

/* ============ language ============ */
var I18N = all("[data-k]"); I18N.forEach(function (o) { o.dataset.ko = o.innerHTML; });
function applyLang() {
  document.documentElement.lang = lang;
  I18N.forEach(function (o) { var v = lang === "en" ? EN[o.dataset.k] : o.dataset.ko; o.innerHTML = v == null ? o.dataset.ko : v; });
  all("[data-al]").forEach(function (o) { o.setAttribute("aria-label", T().al[o.dataset.al]); });
  all(".langtog button").forEach(function (b) { b.classList.toggle("on", b.dataset.lang === lang); b.setAttribute("aria-pressed", b.dataset.lang === lang); });
  tags.stn.forEach(function (o, i) { o.textContent = T().st[i]; }); tags.tier[0].textContent = T().build; tags.tier[1].textContent = T().plan;
  if (scene) scene.sign(T().rec); deck($("flowdeck"), T().flow, WHO); deck($("nextdeck"), T().next); mark($("flowdeck"), flowAt); mark($("nextdeck"), nextAt); renderTry(); size();
  if (sheet.open) fillSheet();
}
all(".langtog button").forEach(function (b) {
  b.addEventListener("click", function () {
    if (lang === b.dataset.lang) return; lang = b.dataset.lang;
    try { localStorage.setItem("vpp_lang", lang); } catch (e) {}
    try { var u = new URL(location.href); if (u.searchParams.has("lang")) { u.searchParams.set("lang", lang); history.replaceState(history.state, "", u.pathname + u.search + u.hash); } } catch (e) {}
    applyLang();
  });
});

/* ============ start ============ */
function size() { if (scene) scene.size(view.clientWidth, view.clientHeight); }
for (var i = 0; i < 4; i++) (function (i) { var o = el("button", "col", over); o.type = "button"; el("span", "v", o); el("span", "q", o); tags.col.push(o); o.addEventListener("click", function () { if (tab !== "try") return; stopTour(); pick = i; renderTry(); }); })(i);
fail = el("p", "note", over); unit = el("p", "note", over);
for (i = 0; i < 8; i++) (function (i) { var o = el("button", "stn", over); o.type = "button"; tags.stn.push(o); o.addEventListener("click", function () { if (tab !== "flow") return; stopFlow(); goFlow(i); }); })(i);
for (i = 0; i < 2; i++) tags.tier.push(el("p", "tier", over));

[elP0, elSmp, elTemp].forEach(function (o) {
  o.addEventListener("pointerdown", stopTour); o.addEventListener("keydown", stopTour);
  o.addEventListener("input", function () { stopTour(); pick = null; renderTry(); });
});
$("scene").addEventListener("pointerdown", function () { stopTour(); stopFlow(); });
$("b_why").addEventListener("click", function () { openSheet("why"); }); $("b_eq").addEventListener("click", function () { openSheet("eq"); });
$("b_play").addEventListener("click", startTour); $("sheet_x").addEventListener("click", function () { sheet.close(); });
sheet.addEventListener("click", function (e) { if (e.target === sheet) sheet.close(); });
all("#p-flow .arr").forEach(function (b) { b.addEventListener("click", function () { stopFlow(); goFlow(flowAt + +b.dataset.go); }); });
all("#p-next .arr").forEach(function (b) { b.addEventListener("click", function () { goNext(nextAt + +b.dataset.go); }); });

try { if (!window.THREE) throw new Error("three.js missing"); scene = window.VGScene($("scene"), { reduce: reduce, onframe: place }); }
catch (e) { console.error("3D", e); scene = null; view.classList.add("flat"); $("nogl").hidden = false; }
applyLang(); startTour(); openTab(location.hash.slice(1));
if (window.ResizeObserver) new ResizeObserver(size).observe(view); else window.addEventListener("resize", size);
document.addEventListener("visibilitychange", function () { if (document.hidden) pauseTour(); else if (tour && tab === "try") tourStep(); });
})();
