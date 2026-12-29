/* The bidding arithmetic, ported unchanged from archive/2026-12/index.html (Trade-off Optimization Engine node).
   Differences: the three inputs arrive as arguments instead of being read from the sliders, and the list of ratios can be passed in. */
(function (root) {
"use strict";
var K_FAILURE = 7.34, REPAIR_COST = 2500000, PENALTY_COST = 1000000, TOTAL_RISK_COST = REPAIR_COST + PENALTY_COST;
var RATED_KW = 1000, DAILY_HOURS = 4, RISK_RATIO_THRESHOLD = 0.30, MIN_GAP = 0.15;
var RATIOS = [1.0, 0.7, 0.4, 0];

function heatFactor(t){ return 1 + Math.max(0, t-25) * 0.01; }
function failMult(r){ return r<=0 ? 0 : Math.exp(K_FAILURE*(r-1)); }

/* ratios: optional. The try tab compares the fixed set; the process tab passes the ratios a proposal contained. */
function compute(tempC, smpWon, p0Percent, ratios){
  var t = parseFloat(tempC), smp = parseFloat(smpWon), p0 = parseFloat(p0Percent)/100;
  var h = heatFactor(t);
  var scenarios = (ratios || RATIOS).map(function(r){
    var kw = RATED_KW*r;
    var gross = kw*DAILY_HOURS*smp;
    var adjFail = Math.min(1, p0*failMult(r)*h);
    var riskCost = adjFail*TOTAL_RISK_COST;
    var net = gross - riskCost;
    var riskRatio = gross>0 ? riskCost/gross : null;
    return {ratio:r, kw:kw, gross:gross, riskCost:riskCost, net:net, adjFail:adjFail, riskRatio:riskRatio};
  });
  return {t:t, smp:smp, p0:p0, h:h, scenarios:scenarios};
}
function pickBest(d){
  return d.scenarios.reduce(function(a,b){ return (b.ratio>0 && b.net>a.net) ? b : a; }, {net:-Infinity,ratio:-1});
}

root.VG = { K_FAILURE:K_FAILURE, REPAIR_COST:REPAIR_COST, PENALTY_COST:PENALTY_COST, TOTAL_RISK_COST:TOTAL_RISK_COST,
  RATED_KW:RATED_KW, DAILY_HOURS:DAILY_HOURS, RISK_RATIO_THRESHOLD:RISK_RATIO_THRESHOLD, MIN_GAP:MIN_GAP, RATIOS:RATIOS,
  heatFactor:heatFactor, failMult:failMult, compute:compute, pickBest:pickBest };
})(typeof window !== "undefined" ? window : globalThis);
