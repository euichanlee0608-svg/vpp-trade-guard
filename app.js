(function () {
"use strict";
var $ = function (id) { return document.getElementById(id); }, all = function (q) { return [].slice.call(document.querySelectorAll(q)); };
var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;

/* ============ words ============ */
var EN = {
  award: "Hackathon gold, 1st of 23 teams",
  nogl: "The 3D view could not open here. The numbers still work.",
  try_h: "Run a worn battery less, <br>keep more",
  try_p: "Jeju power bids with failure risk priced in.",
  s_g: "Power sales", s_r: "Expected damage", s_n: "What is left",
  c_full: "Always 100%", sl_p0: "Failure risk", sl_smp: "Power price", sl_temp: "Outside temp",
  b_why: "Why it matters", b_eq: "See the math",
  l_g: "Kept", l_r: "Damage", l_x: "Extra over 100%", l_u: "Block = ₩100k",
  flow_h: "AI proposes, code&nbsp;computes, a&nbsp;person&nbsp;decides",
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
    al: { prev: "이전", next: "다음", close: "닫기", tabs: "보기", pick: "상황 고르기" }, rec: "추천", stop: "정지", fail: function (r) { return r + "% 출력의 고장확률"; }, plan: "제 설계", build: "팀원 구현",
    sit: ["평소", "폭염", "지친 배터리", "고장 직전"], tune: "직접 조절", tuned: "결과 보기",
    cond: function (t, p, f) { return t + "℃, " + p + "원/kWh, 기준 고장확률 " + f + "%"; },
    best: function (r) { return "이럴 때는 " + r + "%로 돌려야 가장 많이 남습니다."; },
    gain: function (r, d) { return r + "%면 100%보다 " + d + " 더 남습니다."; },
    less: function (s, r, d) { return s + "%는 " + r + "%보다 " + d + " 덜 남습니다."; },
    loss: function (s) { return s + "%로 돌리면 번 돈보다 고장 비용이 큽니다."; },
    who: { code: "코드 (상자)", ai: "AI (공)", man: "사람 (인형)" },
    st: ["데이터 수집", "고장확률", "출력 제안", "손익 계산", "교차 검토", "재계산 대조", "재시도 게이트", "사람 승인"],
    flow: [
      ["데이터를 자동으로 모읍니다", "15분마다, 입찰 마감 5분 전에 돌아갑니다. 하늘상태와 풍속도 가져옵니다. 센서 값은 시연용 자료였습니다."],
      ["고장확률을 냅니다", "온도, 진동, 전류, 압력을 0.35, 0.35, 0.15, 0.15로 더합니다. 심각한 신호가 하나라도 있으면 최소 0.75로 올립니다."],
      ["검토할 출력을 제안합니다", "LLM이 성향이 다른 두 비율을 고릅니다. 돈 계산은 시키지 않습니다."],
      ["후보마다 손익을 계산합니다", "수익에서 고장 비용을 뺀 순이익을 코드가 냅니다. 체험 탭과 같은 공식입니다."],
      ["두 AI가 따로 검토합니다", "안전 담당은 정비기록을 가장 먼저 봅니다. 재무 담당은 이미 계산된 숫자만 인용합니다."],
      ["처음부터 다시 계산해 맞춰 봅니다", "1원 넘게 어긋나면 반려합니다. 응답 형식, 물리적 타당성, 후보 간격(15%p 이상)도 확인합니다."],
      ["다시 묻는 건 한 번뿐입니다", "그래도 막히면 반려 표시를 단 채 사람에게 넘깁니다. AI 검증도 완벽하지 않다고 보고 정한 한도입니다."],
      ["운영자가 승인합니다", "Slack에 이렇게 도착합니다. 하나를 눌러 승인해 보세요."]
    ],
    f: { live: "공식으로 지금 계산한 값", ex: "AI 답변 예시", exn: "AI 답변 예시, 숫자는 계산한 값", real: "해커톤 시연 영상의 실제 AI 답변", realin: "해커톤 시연 영상의 기온·가격, 고장확률은 영상 속 금액에서 거꾸로 구한 값", realout: "해커톤 시연 영상의 결과", why30: "30%를 낸 근거", said: "외기온이 35도 이상으로 설비 발열 부담이 크며, … 보수적으로 접근할 필요가 있습니다.", fact: "실제 기온은 29℃였습니다. AI도 틀릴 수 있어서 금액은 코드가 계산하게 했습니다.",
      fixed: "체험 탭은 비교하기 쉽게 100, 70, 40%로 고정했습니다.", inp: "이 상황의 입력값", log: "실제로는 누른 선택이 Google Sheets에 기록됩니다.",
      smp: "전력 가격(SMP)", temp: "제주 기온", sens: "배터리 센서", sensv: "온도, 진동, 전류, 압력", p0: "기준 고장확률", lvl: "위험 등급", lv: ["낮음", "보통", "높음", "심각"],
      bold: "공격적인 안", safe: "보수적인 안", stop: "정지, 늘 함께 검토",
      out: "출력", g: "판매 수익", r: "고장 비용", n: "남는 돈", a1: "첫 계산", a2: "다시 계산", df: "차이",
      sr: "안전 담당", fr: "재무 담당", ok: "승인", no: "반려",
      srReal: "부품 교체 대기와 이상 소음 발생", frReal: "비율별 양수 순이익 확인됨",
      srOk: function (a) { return "제시된 출력에서 운전 가능. 가장 높은 " + a + "%도 위험 신호 없음"; }, srNo: function (l) { return l + " 출력 제한 필요. 고장확률이 높음"; },
      frOk: function (a, n) { return a + "% 안 순이익 " + n + ", 리스크 비율 " ; }, frNo: "모든 안이 손실이거나 리스크 비율 30% 이상",
      rd: function (i) { return i + "회차"; }, unk: "제안 내용은 영상에 없음", pass: "재시도 없이 사람에게 넘깁니다.", pass2: "두 번째 제안이 통과해 사람에게 넘깁니다.", fail2: "두 번 모두 막혀, 반려 표시를 단 채 사람에게 넘깁니다.",
      msg: "입찰 시나리오 1차 제안", st: function (v, i, l) { return "검증 " + v + " (검토 " + i + "회차), 위험 등급 " + l; }, pf: "고장확률", plan: function (a) { return a + "% 안"; },
      done: function (a) { return "“" + a + "% 안”을 선택하셨습니다."; }, demo85: "시연에서도 85% 안을 눌렀습니다.", topPick: "후보 중 가장 많이 남는 안입니다.", lessPick: function (d) { return "가장 많이 남는 안보다 " + d + " 적습니다."; }, first: "처음부터" },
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
    al: { prev: "Previous", next: "Next", close: "Close", tabs: "Views", pick: "Choose a situation" }, rec: "Best", stop: "Stop", fail: function (r) { return "Failure at " + r + "%"; }, plan: "My design", build: "Teammates’ build",
    sit: ["Normal", "Heat", "Worn", "Failing"], tune: "Adjust it", tuned: "See result",
    cond: function (t, p, f) { return t + "℃, ₩" + p + "/kWh, base failure risk " + f + "%"; },
    best: function (r) { return "Here, " + r + "% output leaves the most."; },
    gain: function (r, d) { return r + "% keeps " + d + " more than 100%."; },
    less: function (s, r, d) { return s + "% leaves " + d + " less than " + r + "%."; },
    loss: function (s) { return "At " + s + "%, damage costs more than sales."; },
    who: { code: "Code (box)", ai: "AI (ball)", man: "Person (figure)" },
    st: ["Collect data", "Failure risk", "Propose", "Profit math", "Two reviews", "Recalculate", "Retry gate", "Approve"],
    flow: [
      ["Data arrives on its own", "Runs every 15 minutes, five minutes before the bid closes. Sky and wind come in too. Sensor values were demo data."],
      ["Failure risk is scored", "Temperature, vibration, current and pressure, weighted 0.35, 0.35, 0.15 and 0.15. One critical signal lifts it to at least 0.75."],
      ["An LLM suggests output levels", "It picks two ratios with different appetites for risk. It is not asked to work out the money."],
      ["Code works out each profit", "Sales minus expected damage, computed by code. Same formula as the Try it tab."],
      ["Two AIs review separately", "Safety reads the maintenance records first. Finance may only quote numbers already computed."],
      ["Everything is recalculated", "A gap over 1 won is rejected. Response format, physical limits and spacing (15 points or more) are checked too."],
      ["Only one retry", "If the second try fails as well, it goes to a person marked as rejected. AI checking is not perfect either."],
      ["An operator approves", "This arrives in Slack. Press one to approve it."]
    ],
    f: { live: "Computed now with the formula", ex: "Example AI reply", exn: "Example AI reply, with computed numbers", real: "Actual AI reply in the demo, translated", realin: "Temperature and price from the hackathon demo; the failure chance is worked back from the amounts shown there", realout: "What happened in the hackathon demo", why30: "Its reason for 30%", said: "Outside temperature is 35℃ or higher, so the heat load is heavy, … a conservative approach is needed.", fact: "It was actually 29℃. AI can get facts wrong, so code calculates the money.",
      fixed: "The Try it tab keeps 100, 70 and 40% fixed for comparison.", inp: "Inputs for this situation", log: "In the real system the choice is logged to Google Sheets.",
      smp: "Power price (SMP)", temp: "Jeju temperature", sens: "Sensors", sensv: "Heat, vibration, current, pressure", p0: "Base failure risk", lvl: "Risk level", lv: ["Low", "Medium", "High", "Critical"],
      bold: "The bold option", safe: "The cautious option", stop: "Stop, always on the list",
      out: "Output", g: "Sales", r: "Damage", n: "Left", a1: "First", a2: "Again", df: "Gap",
      sr: "Safety", fr: "Finance", ok: "Approve", no: "Reject",
      srReal: "Part awaiting replacement, abnormal noise", frReal: "Positive net profit confirmed at each ratio",
      srOk: function (a) { return "Safe to run. No warning signs even at " + a + "%"; }, srNo: function (l) { return "Limit " + l + ". Failure chance is too high"; },
      frOk: function (a, n) { return a + "% nets " + n + ", risk ratio "; }, frNo: "Every option loses money or has a risk ratio of 30% or more",
      rd: function (i) { return "Round " + i; }, unk: "Proposal not shown in the video", pass: "Goes to a person with no retry.", pass2: "The second proposal passes and goes to a person.", fail2: "Rejected twice, so it goes to a person marked as rejected.",
      msg: "First proposal", st: function (v, i, l) { return "Check: " + v + " (round " + i + "), risk level " + l; }, pf: "Failure", plan: function (a) { return a + "%"; },
      done: function (a) { return "You chose " + a + "%."; }, demo85: "The demo chose 85% too.", topPick: "It leaves the most of these options.", lessPick: function (d) { return "That is " + d + " less than the best option."; }, first: "Start over" },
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
/* temp ℃, price won/kWh, base failure %. "normal" is the evidence viewer's sample input, "worn" the run in the demo video. */
var SITS = [[31.4, 142, 4.1], [37, 142, 5.2], [29, 156.99, 24], [33, 142, 60]], REAL = 2;
var tab = "try", pick = null, D, best, COLS, scene = null, flowAt = 0, nextAt = 0, sit = REAL, intro = 0, hotter = false, S = null, chosen = -1;
var tags = { col: [], stn: [], tier: [] }, fail;

function el(tag, cls, parent) { var o = document.createElement(tag); if (cls) o.className = cls; parent.appendChild(o); return o; }
function at(o, x, y) { o.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)"; }
function calc() { D = VG.compute(hotter ? parseFloat(elTemp.value) + 5 : elTemp.value, elSmp.value, elP0.value); best = VG.pickBest(D); COLS = D.scenarios.slice().reverse(); }
function selected() { return pick === null ? COLS.indexOf(best) : pick; }
function glue(s) { return s.replace(/%(?=[가-힣])/g, "%\u2060"); }                // keep the particle with its percent sign
function P(r) { return Math.round(r * 100); }
function amt(n) { var a = Math.round(n), s = a < 0 ? "−" : ""; return s + Math.abs(a).toLocaleString(loc()); }

function renderTry() {
  calc();
  var sel = selected(), s = COLS[sel], t = T(), b = COLS.indexOf(best);
  $("v_p0").textContent = parseFloat(elP0.value).toFixed(1) + "%"; $("v_temp").textContent = parseFloat(elTemp.value).toFixed(1) + "℃"; $("v_smp").textContent = lang === "en" ? "₩" + elSmp.value + "/kWh" : elSmp.value + "원/kWh";
  var full = D.scenarios[0];
  $("cond").textContent = t.cond(num(elTemp.value, 1), num(elSmp.value, 0), num(elP0.value, 1));
  var side = intro ? best : s;                                                 // the opening move only changes the model and the sentence
  [[full, "a"], [side, "b"]].forEach(function (q) {
    $("g_" + q[1]).textContent = won(q[0].gross); $("r_" + q[1]).textContent = (Math.round(q[0].riskCost) > 0 ? "−" : "") + won(q[0].riskCost); $("n_" + q[1]).textContent = won(q[0].net); $("n_" + q[1]).classList.toggle("neg", q[0].net < 0);
  });
  $("c_b").textContent = (side === best ? t.rec + " " : "") + (side.ratio ? P(side.ratio) + "%" : t.stop);
  var say = sel !== b ? (s.net < 0 ? t.loss(P(s.ratio)) : t.less(P(s.ratio), P(best.ratio), short(best.net - s.net))) : best.ratio < 1 ? t.gain(P(best.ratio), short(best.net - full.net)) : t.best(100);
  say = glue(say); if ($("cap").textContent !== say) $("cap").textContent = say;
  COLS.forEach(function (c, i) {
    var o = tags.col[i], v = o.firstChild; o.classList.toggle("best", i === b); o.setAttribute("aria-pressed", i === sel);
    v.textContent = c.ratio ? short(c.net) : ""; v.classList.toggle("neg", c.net < 0); o.lastChild.textContent = c.ratio ? P(c.ratio) + "%" : t.stop;
  });
  fail.innerHTML = (tab === "next" ? "<b>" + num(D.t, 1) + "℃</b><br>" : "") + t.fail(P(s.ratio)) + " <b>" + pct(s.adjFail) + "</b>"; fail.classList.toggle("hot", s.adjFail >= .1);
  if (scene) scene.setTry(COLS, sel, b);
}

/* labels follow the model */
function place(v) {
  var i, o, q, w = view.clientWidth;
  if (v === "try") {
    for (i = 0; i < 4; i++) { q = scene.column(i); o = tags.col[i]; var top = Math.min(q.top[1], q.base[1] - 40) - 22; o.style.width = q.w.toFixed(0) + "px"; o.style.height = (q.base[1] - top + 24).toFixed(0) + "px"; at(o, q.top[0] - q.w / 2, top); o.lastChild.style.top = (q.base[1] - top - 11).toFixed(0) + "px"; }
    q = scene.battery(); at(fail, Math.max(12, q[0] - fail.offsetWidth / 2), Math.max(0, q[1] - 16 - fail.offsetHeight)); 
  } else if (v === "flow") {
    for (i = 0; i < 8; i++) { q = scene.station(i); o = tags.stn[i]; at(o, Math.max(2, Math.min(w - o.offsetWidth - 2, q[0] - o.offsetWidth / 2)), q[1] - 22); o.style.visibility = q[2] ? "" : "hidden"; }
  } else if (v === "roles") {
    for (i = 0; i < 2; i++) { q = scene.tier(i); at(tags.tier[i], Math.max(14, q[0]), Math.min(view.clientHeight - 22, q[1] + 2)); }
  }
}

/* ============ one bid walked through the pipeline ============
   Every amount and probability comes from VG.compute(). The proposed ratios and the reviewers' sentences are examples,
   except in the "worn" situation, where they are what the AIs answered in the hackathon demo video.
   Example verdicts follow the project's own limits: Slack marked a failure chance above 5% as dangerous,
   finance needs one option that earns money with a risk ratio below 30%. */
var DANGER = .05;
function round(ratios, real) {
  var list = VG.compute(elTemp.value, elSmp.value, elP0.value, ratios.concat(0)).scenarios, run = list.filter(function (s) { return s.ratio > 0; });
  var hot = run.filter(function (s) { return s.adjFail > DANGER; }), good = run.filter(function (s) { return s.net >= 0 && s.riskRatio < VG.RISK_RATIO_THRESHOLD; }).sort(function (a, b) { return b.net - a.net; });
  return { list: list, run: run, hot: hot, good: good, safety: !real && !hot.length, finance: good.length > 0, ok: !real && !hot.length && good.length > 0 };
}
function simulate() {
  if (sit === REAL) { var q = round([.3, .85], true); S = { real: true, first: null, last: q, seen: q, tries: 2 }; }
  else { var a = round([1, .7]), b = a.ok ? null : round([.7, .4]); S = { real: false, first: a, last: b || a, seen: a, tries: b ? 2 : 1 }; }
  S.level = [.2, .5, .75].filter(function (x) { return D.p0 >= x; }).length;                 // PHM Engine grades
}
/* the second calculation, written out separately from compute() */
function again(s) { return s.ratio * VG.RATED_KW * VG.DAILY_HOURS * parseFloat(elSmp.value) - Math.min(1, parseFloat(elP0.value) / 100 * VG.failMult(s.ratio) * VG.heatFactor(parseFloat(elTemp.value))) * VG.TOTAL_RISK_COST; }
function marks() { if (!S) return null; if (flowAt < 4) return [2, 2, 2]; var q = flowAt >= 6 ? S.last : S.seen; return q.list.map(function (s) { return s.ratio && (S.real || s.adjFail > DANGER) ? 0 : 1; }); }

function rows(list) { return '<dl class="kv">' + list.map(function (r) { return "<div><dt>" + r[0] + "</dt><dd" + (r[2] ? ' class="' + r[2] + '"' : "") + ">" + r[1] + "</dd></div>"; }).join("") + "</dl>"; }
function grid(head, list) { return '<table class="tb"><thead><tr>' + head.map(function (h) { return "<th scope=\"col\">" + h + "</th>"; }).join("") + "</tr></thead><tbody>" + list.map(function (r) { return "<tr>" + r.map(function (c, i) { return i ? "<td" + (/^−/.test(c) ? ' class="neg"' : "") + ">" + c + "</td>" : '<th scope="row">' + c + "</th>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>"; }
function verdict(ok) { var f = T().f; return '<b class="' + (ok ? "yes" : "no") + '">' + (ok ? f.ok : f.no) + "</b>"; }
function names(list) { return list.map(function (s) { return P(s.ratio) + "%"; }).join(", "); }
function stepData(i) {
  var f = T().f, q = S.seen, price = Math.round(elSmp.value * 100) / 100, hi = Math.max.apply(null, q.run.map(function (s) { return s.ratio; }));
  if (i === 0) return [S.real ? f.realin : f.inp, rows([[f.smp, lang === "en" ? "₩" + price + "/kWh" : price + "원/kWh"], [f.temp, num(elTemp.value, 1) + "℃"], [f.sens, f.sensv]])];
  if (i === 1) return [S.real ? f.realin : f.inp, rows([[f.p0, num(elP0.value, 1) + "%"], [f.lvl, f.lv[S.level]]])];
  if (i === 2) return [S.real ? f.real : f.ex, rows(q.list.map(function (s) { return [s.ratio ? (s.ratio === hi ? f.bold : f.safe) : f.stop, P(s.ratio) + "%"]; })) + (S.real ? '<div class="rv"><p><span>' + f.why30 + "</span><q>" + f.said + '</q></p></div><p class="src">' + f.fact + "</p>" : "")];
  if (i === 3) return [f.live, grid([f.out, f.g, f.r, f.n], q.list.map(function (s) { return [P(s.ratio) + "%", amt(s.gross), amt(s.riskCost), amt(s.net)]; })) + (S.real ? '<p class="src">' + f.fixed + "</p>" : "")];
  if (i === 4) {
    var g = q.good[0], a = S.real ? f.srReal : q.safety ? f.srOk(P(hi)) : f.srNo(names(q.hot)), b = S.real ? f.frReal : g ? f.frOk(P(g.ratio), won(g.net)) + pct(g.riskRatio) : f.frNo;
    return [S.real ? f.real : f.exn, '<div class="rv"><p><span>' + f.sr + "</span>" + verdict(q.safety) + "<q>" + a + "</q></p><p><span>" + f.fr + "</span>" + verdict(q.finance) + "<q>" + b + "</q></p></div>"];
  }
  if (i === 5) return [f.live, grid([f.out, f.a1, f.a2, f.df], q.list.map(function (s) { var x = again(s); return [P(s.ratio) + "%", amt(s.net), amt(x), lang === "en" ? "₩" + amt(x - s.net) : amt(x - s.net) + "원"]; }))];
  if (i === 6) {
    var l = [[f.rd(1), (S.first ? names(S.first.run) : f.unk) + " " + verdict(S.first ? S.first.ok : false)]]; if (S.tries === 2) l.push([f.rd(2), names(S.last.run) + " " + verdict(S.last.ok)]);
    return [S.real ? f.realout : f.ex, rows(l) + '<p class="end">' + (S.tries === 1 ? f.pass : S.last.ok ? f.pass2 : f.fail2) + "</p>"];
  }
  return ["", '<div class="msg"><p class="mt">[VPP Trade-Guard] ' + f.msg + "</p><p>" + f.st((S.last.ok ? f.ok : f.no), S.tries, f.lv[S.level]) + '</p><table class="tb"><thead><tr><th scope="col">' + f.out + '</th><th scope="col">' + f.pf + '</th><th scope="col">' + f.n + "</th></tr></thead><tbody>" +
    S.last.list.map(function (s) { return '<tr><th scope="row">' + P(s.ratio) + "%</th><td>" + (s.adjFail * 100).toFixed(2) + "%</td><td" + (s.net < 0 ? ' class="neg"' : "") + ">" + won(s.net) + "</td></tr>"; }).join("") + '</tbody></table><div class="bt">' +
    S.last.list.map(function (s, k) { return '<button type="button" data-k="' + k + '" class="' + (k === 0 ? "go" : s.ratio ? "" : "halt") + '" aria-pressed="' + (k === chosen) + '">' + f.plan(P(s.ratio)) + "</button>"; }).join("") + '</div><p class="rp" role="status">' + reply() + "</p></div>"];
}
function reply() {
  var f = T().f; if (chosen < 0) return f.log; var l = S.last.list, c = l[chosen], top = Math.max.apply(null, l.map(function (s) { return s.net; }));
  return "<b>" + f.done(P(c.ratio)) + "</b> " + (S.real && c.ratio === .85 ? f.demo85 : c.net === top ? f.topPick : f.lessPick(won(top - c.net)));
}
function fillFlow() {
  simulate(); var box = $("flowdeck"), t = T(); box.textContent = "";
  t.flow.forEach(function (d, i) {
    var o = el("div", "", box), w = el("p", "who k-" + WHO[i], o), x = stepData(i); w.textContent = t.who[WHO[i]]; if (NODE[i]) el("span", "", w).textContent = NODE[i];
    el("h3", "", o).textContent = d[0]; el("p", "tx", o).textContent = glue(d[1]);
    var b = el("div", "dt", o); b.innerHTML = (x[0] ? '<p class="src">' + x[0] + "</p>" : "") + x[1];
  });
  box.lastChild.querySelectorAll(".bt button").forEach(function (b, k) { b.addEventListener("click", function () { chosen = k; [].forEach.call(b.parentNode.children, function (o, n) { o.setAttribute("aria-pressed", n === k); }); box.lastChild.querySelector(".rp").innerHTML = reply(); }); });
}

/* ============ decks ============ */
function deck(box, list) {
  box.textContent = "";
  list.forEach(function (d) { var o = el("div", "", box); el("h3", "", o).textContent = d[0]; el("p", "tx", o).textContent = glue(typeof d[1] === "function" ? d[1].apply(null, hotPair()) : d[1]); });
}
function hotPair() { var a = VG.compute(elTemp.value, elSmp.value, elP0.value), b = VG.compute(parseFloat(elTemp.value) + 5, elSmp.value, elP0.value); return [a, b].map(function (d) { return { t: num(d.t, 1), f: d.scenarios[0].adjFail }; }); }
function mark(box, i) { [].forEach.call(box.children, function (o, k) { o.classList.toggle("on", k === i); o.setAttribute("aria-hidden", k !== i); }); }
function goFlow(i) {
  flowAt = (i + 8) % 8; mark($("flowdeck"), flowAt); $("flowpos").textContent = (flowAt + 1) + " / 8";
  $("flownext").textContent = flowAt === 7 ? T().f.first : T().st[flowAt + 1];
  tags.stn.forEach(function (o, k) { o.classList.toggle("on", k === flowAt); o.setAttribute("aria-pressed", k === flowAt); });
  if (scene && tab === "flow") scene.setFlow(flowAt, "flow", marks(), S.tries === 2);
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
  tags.col.concat([fail]).forEach(function (o) { o.hidden = v !== "try"; }); tags.stn.forEach(function (o) { o.hidden = v !== "flow"; }); tags.tier.forEach(function (o) { o.hidden = v !== "roles"; });
  if (!scene || shown === v) return; shown = v; view.classList.add("swap"); scene.show(v); requestAnimationFrame(function () { requestAnimationFrame(function () { view.classList.remove("swap"); }); });
}
var TABS = ["try", "flow", "roles", "next", "result"];
function openTab(name) {
  tab = TABS.indexOf(name) < 0 ? "try" : name; app.dataset.tab = tab; clearInterval(hotTimer); hotter = false;
  TABS.forEach(function (n) { $("p-" + n).hidden = n !== tab; });
  all("#tabs a").forEach(function (a) { if (a.dataset.tab === tab) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  if (tab !== "next") { showView(tab); size(); }
  if (tab === "try") { pick = intro ? pick : null; renderTry(); } else endIntro();
  if (tab === "flow") { fillFlow(); goFlow(flowAt); }
  if (tab === "roles" && scene) scene.setFlow(0, "roles");
  if (tab === "next") { deck($("nextdeck"), T().next); goNext(nextAt); size(); }
}
window.addEventListener("hashchange", function () { openTab(location.hash.slice(1)); });

/* ============ opening move: "always 100%" for a moment, then the recommendation ============ */
function startIntro() { if (reduce) return; pick = 3; intro = setTimeout(function () { intro = 0; pick = null; if (tab === "try") renderTry(); }, 2800); }
function endIntro() { if (!intro) return; clearTimeout(intro); intro = 0; pick = null; }

/* ============ situations ============ */
function setSit(i) { endIntro(); sit = i; pick = null; chosen = -1; var q = SITS[i]; elTemp.value = q[0]; elSmp.value = q[1]; elP0.value = q[2]; paintSit(); renderTry(); if (tab === "flow") { fillFlow(); goFlow(flowAt); } }
function paintSit() { all(".sits button").forEach(function (b) { var i = +b.dataset.i; b.textContent = T().sit[i]; b.classList.toggle("on", i === sit); b.setAttribute("aria-pressed", i === sit); }); }
function tune(on) { $("p-try").classList.toggle("tuning", on); $("b_tune").textContent = on ? T().tuned : T().tune; $("b_tune").setAttribute("aria-expanded", on); size(); }

/* ============ sheet: background and equations ============ */
var sheet = $("sheet"), kind = "", mj = null;
function openSheet(k) { endIntro(); kind = k; fillSheet(); if (!sheet.open) sheet.showModal(); $("sheet_in").scrollTop = 0; }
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
  if (scene) scene.sign(T().rec); paintSit(); tune($("p-try").classList.contains("tuning")); fillFlow(); goFlow(flowAt); deck($("nextdeck"), T().next); mark($("nextdeck"), nextAt); renderTry(); size();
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
for (var i = 0; i < 4; i++) (function (i) { var o = el("button", "col", over); o.type = "button"; el("span", "v", o); el("span", "q", o); tags.col.push(o); o.addEventListener("click", function () { if (tab !== "try") return; endIntro(); pick = i; renderTry(); }); })(i);
fail = el("p", "note", over);
for (i = 0; i < 8; i++) (function (i) { var o = el("button", "stn", over); o.type = "button"; tags.stn.push(o); o.addEventListener("click", function () { if (tab !== "flow") return; goFlow(i); }); })(i);
for (i = 0; i < 2; i++) tags.tier.push(el("p", "tier", over));

[elP0, elSmp, elTemp].forEach(function (o) {
  o.addEventListener("input", function () { endIntro(); if (o === elSmp || +elSmp.value % 1) elSmp.value = Math.round(elSmp.value); sit = -1; pick = null; chosen = -1; paintSit(); renderTry(); });
});
all(".sits").forEach(function (box) { SITS.forEach(function (q, i) { var b = el("button", "", box); b.type = "button"; b.dataset.i = i; b.addEventListener("click", function () { setSit(i); }); }); });
$("b_tune").addEventListener("click", function () { endIntro(); renderTry(); tune(!$("p-try").classList.contains("tuning")); });
$("scene").addEventListener("pointerdown", function () { endIntro(); if (tab === "try") renderTry(); });
$("b_why").addEventListener("click", function () { openSheet("why"); }); $("b_eq").addEventListener("click", function () { openSheet("eq"); });
$("sheet_x").addEventListener("click", function () { sheet.close(); });
sheet.addEventListener("click", function (e) { if (e.target === sheet) sheet.close(); });
all("#p-flow .arr").forEach(function (b) { b.addEventListener("click", function () { goFlow(flowAt + +b.dataset.go); }); });
all("#p-next .arr").forEach(function (b) { b.addEventListener("click", function () { goNext(nextAt + +b.dataset.go); }); });

/* numbers first; the model joins when three.js has arrived */
function flat(e) { console.error("3D", e); scene = null; view.classList.add("flat"); $("nogl").hidden = false; }
function start3D() {
  if (scene) return;
  try { if (!window.THREE) throw new Error("three.js missing"); scene = window.VGScene($("scene"), { reduce: reduce, onframe: place }); } catch (e) { flat(e); return; }
  scene.sign(T().rec); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { scene.sign(T().rec); });
  view.classList.remove("wait3d"); shown = ""; size(); openTab(tab); if (!intro && tab === "try" && !touched) { startIntro(); renderTry(); }
}
var touched = false; ["pointerdown", "keydown"].forEach(function (n) { document.addEventListener(n, function () { touched = true; }, true); });
setSit(REAL); applyLang(); openTab(location.hash.slice(1));
if (window.ResizeObserver) new ResizeObserver(size).observe(view); else window.addEventListener("resize", size);
if (window.THREE) start3D(); else { var three = $("three"); if (three.dataset.failed) flat(new Error("three.js did not load")); else { three.addEventListener("load", start3D); three.addEventListener("error", function () { flat(new Error("three.js did not load")); }); } }
})();
