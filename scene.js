/* The 3D model table. Four views share one renderer:
   try    = battery at the back, one stack of money blocks per output ratio (green = kept, brick = expected breakdown cost)
   flow   = the eight pipeline stations; cube = code, ball = AI, figure = person
   roles  = the same stations twice: line drawing above (design), solid below (build)
   result = 23 blocks, one raised */
window.VGScene = function (canvas, opt) {
  "use strict";
  var reduce = opt.reduce, U = 100000, UH = .34, PLATE = .46, DROP = 2;     // one block = 100,000 KRW
  var C = { green: "#4C7F5C", brick: "#B9523F", ochre: "#D49A3A", stone: "#6C726B", paper: "#F7F7F0", land: "#C3CFB4", hill: "#A9BB9A", ink: "#33424C", bg: "#E6EADF", pale: "#D3D9CB" };
  function col(h) { return new THREE.Color(h).convertSRGBToLinear(); }

  var R = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  R.setClearColor(0, 0); R.outputEncoding = THREE.sRGBEncoding;
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.shadowMap.autoUpdate = false;
  var scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, .5, 120);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xb9c2ab, .72));
  var sun = new THREE.DirectionalLight(0xfff1dc, .72); sun.position.set(-5, 10, 7); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 3; sun.shadow.bias = -.0012; sun.shadow.normalBias = .03;
  var sc = sun.shadow.camera; sc.left = -8; sc.right = 8; sc.top = 8; sc.bottom = -8; sc.near = 1; sc.far = 30;
  scene.add(sun);

  /* ---- small kit ---- */
  function rbox(w, h, d, r) {                                               // box with softened edges, centred
    r = Math.min(r, w / 2.2, h / 2.2, d / 2.2);
    var s = new THREE.Shape(), a = w / 2 - r, b = h / 2 - r;
    s.moveTo(-a, -b); s.lineTo(a, -b); s.lineTo(a, b); s.lineTo(-a, b); s.lineTo(-a, -b);
    var g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 2, curveSegments: 1 });
    g.translate(0, 0, -(d - 2 * r) / 2); return g;
  }
  function mat(h) { return new THREE.MeshLambertMaterial({ color: col(h) }); }
  function put(parent, geo, m, x, y, z, cast) {
    var o = new THREE.Mesh(geo, typeof m === "string" ? mat(m) : m); o.position.set(x || 0, y || 0, z || 0);
    o.castShadow = cast !== false; o.receiveShadow = true; parent.add(o); return o;
  }
  function near(c, t, dt, rate) { if (reduce) return t; var n = c + (t - c) * (1 - Math.exp(-dt * rate)); return Math.abs(n - t) < .0006 ? t : n; }

  var G = { try: new THREE.Group(), flow: new THREE.Group(), result: new THREE.Group() };
  Object.keys(G).forEach(function (k) { G[k].visible = false; scene.add(G[k]); });

  /* ================= try ================= */
  var BX = -2.2, PX = [-2.43, -.81, .81, 2.43], stacks = [], T = { sel: 2, best: 2, fail: 0, ratio: 1 };
  var A = { plug: PX[3], flagX: PX[3], flagY: 2, heat: 0, out: 1 };          // eased values
  (function () {
    var g = G.try;
    put(g, rbox(6.9, .34, 3.5, .08), C.land, 0, -.19, -2.62);
    put(g, new THREE.CylinderGeometry(.55, 2.1, .95, 40), C.hill, 1.15, .44, -3.05, false);
    var slab = rbox(1, 1, 1, .045), greenM = mat(C.green), gainM = mat("#93B84E"), brickM = mat(C.brick), i, k;
    PX.forEach(function (x) {
      var s = { x: x, g: 0, r: 0, z: 0, green: [], gain: [], red: [], from: 0, hang: [], plate: null, grp: new THREE.Group() }; g.add(s.grp); s.grp.position.x = x;
      s.plate = put(s.grp, rbox(1.44, PLATE, 1.34, .07), mat(C.stone), 0, -PLATE / 2, 0);
      for (i = 0; i < 11; i++) { s.green.push(put(s.grp, slab, greenM)); s.red.push(put(s.grp, slab, brickM)); s.gain.push(put(s.grp, slab, gainM)); }
      for (i = 0; i <= DROP; i++) s.hang.push(put(s.grp, slab, brickM));
      stacks.push(s);
    });
    /* battery container */
    var b = new THREE.Group(); b.position.set(BX, 0, -2.1); g.add(b); T.bat = b;
    T.batM = mat(C.paper);
    put(b, rbox(1.96, 1.3, 1.1, .07), T.batM, 0, .73, 0);
    put(b, rbox(2.08, .1, 1.2, .04), C.stone, 0, 1.42, 0); put(b, rbox(2.08, .1, 1.2, .04), C.stone, 0, .05, 0);
    T.cells = [];
    for (k = 0; k < 10; k++) T.cells.push(put(b, rbox(.115, .82, .06, .02), mat(C.pale), -.765 + k * .17, .74, .57, false));
    T.puffs = [];
    for (k = 0; k < 9; k++) { var p = put(b, new THREE.IcosahedronGeometry(.17, 1), new THREE.MeshLambertMaterial({ color: col("#8C8A84"), transparent: true, opacity: 0 }), 0, 0, 0, false); p.visible = false; T.puffs.push(p); }
    /* wind and sun */
    T.rotors = [];
    [[.05, 2.75, -3.75], [1.2, 2.15, -3.15]].forEach(function (q) {
      put(g, new THREE.CylinderGeometry(.035, .075, q[1], 12), C.paper, q[0], q[1] / 2 + (q[0] > 1 ? .5 : 0), q[2]);
      var r = new THREE.Group(); r.position.set(q[0], q[1] + (q[0] > 1 ? .5 : 0), q[2] + .12); g.add(r); T.rotors.push(r);
      put(r, new THREE.SphereGeometry(.09, 12, 10), C.paper, 0, 0, 0, false);
      for (k = 0; k < 3; k++) { var h = new THREE.Group(); h.rotation.z = k * 2.0944; r.add(h); put(h, rbox(.1, .95, .03, .012), C.paper, 0, .52, 0, false); }
    });
    [0, 1].forEach(function (n) { var o = put(g, rbox(.95, .05, .62, .015), "#4A6075", 2.55, .36, -1.62 - n * .85); o.rotation.x = .55; put(g, rbox(.08, .34, .08, .01), C.stone, 2.55, .15, -1.66 - n * .85); });
    /* cable to the chosen output */
    T.wA = put(g, rbox(1, .07, .1, .02), C.ochre, 0, .03, -1.2, false); T.wB = put(g, rbox(.1, .07, .62, .02), C.ochre, 0, .03, -.94, false);
    put(g, rbox(.1, .07, .4, .02), C.ochre, BX, .03, -1.36, false);
    /* flag on the recommended output */
    T.flag = new THREE.Group(); g.add(T.flag);
    T.pole = put(T.flag, new THREE.CylinderGeometry(.026, .026, 1, 8), C.ink, 0, .5, 0);
    var cv = document.createElement("canvas"); cv.width = 256; cv.height = 100; T.tex = new THREE.CanvasTexture(cv); T.tex.encoding = THREE.sRGBEncoding; T.tex.anisotropy = 4;
    T.cloth = put(T.flag, new THREE.BoxGeometry(1.08, .42, .04), new THREE.MeshBasicMaterial({ map: T.tex }), -.54, 1, 0);
  })();
  function span(o, a, b, w, off) { if (b - a < 60) { o.visible = false; return; } o.visible = true; var h = (b - a) / U * UH; o.scale.set(w, Math.max(.012, h - .022), w); o.position.y = a / U * UH + h / 2 + off; }
  function drawStack(s) {
    var net = s.g - s.r, keep = Math.max(0, net), loss = Math.max(0, -net), lift = .15 * Math.min(1, keep / U), i;
    s.lift = lift; s.top = s.g / U * UH + lift;
    for (i = 0; i < 11; i++) {
      span(s.green[i], i * U, Math.min((i + 1) * U, keep, s.from), 1.08, 0);
      span(s.gain[i], Math.max(i * U, Math.min(keep, s.from)), Math.min((i + 1) * U, keep), 1.08, 0);
      span(s.red[i], Math.max(i * U, keep), Math.min((i + 1) * U, s.g), 1.08, lift);
    }
    for (i = 0; i <= DROP; i++) {                                           // loss hangs below the plate; past two blocks it is drawn broken off
      var o = s.hang[i], a = i * U, b = Math.min((i + 1) * U, loss); if (i === DROP) b = loss > a ? a + Math.min(U, loss - a) * .7 : a;
      if (b - a < 60) { o.visible = false; continue; } o.visible = true; var h = (b - a) / U * UH;
      o.scale.set(1.08, Math.max(.012, h - .022), 1.08); o.position.y = -PLATE - a / U * UH - h / 2 - (i === DROP ? .2 : 0); o.rotation.z = i === DROP ? .07 : 0;
    }
  }
  function stepTry(dt, time) {
    var moving = false, i, s, tgt;
    function go(o, k, t, rate) { var n = near(o[k], t, dt, rate); if (n !== o[k]) { o[k] = n; moving = true; } }
    for (i = 0; i < 4; i++) {
      s = stacks[i]; tgt = T.data ? T.data[i] : { gross: 0, riskCost: 0 };
      if (Math.abs(tgt.gross - s.g) < 40) s.g = tgt.gross; if (Math.abs(tgt.riskCost - s.r) < 40) s.r = tgt.riskCost;
      go(s, "g", tgt.gross, 9); go(s, "r", tgt.riskCost, 9); go(s, "z", i === T.sel ? .34 : 0, 9);
      s.from = i === T.best && i < 3 ? Math.max(0, stacks[3].g - stacks[3].r) : 1e9;     // above this line = more than "always 100%"
      drawStack(s); s.grp.position.z = s.z; s.plate.material.color.copy(col(C.stone)).lerp(col("#39413B"), s.z / .34);
    }
    go(A, "plug", PX[T.sel], 8); go(A, "flagX", PX[T.best], 6); go(A, "flagY", stacks[T.best].top + (vh < 260 ? 1.25 : 1.02), 8);
    go(A, "heat", Math.min(1, Math.sqrt(T.fail) * 1.5), 5); go(A, "out", T.ratio, 7);
    var x0 = BX, x1 = A.plug; T.wA.scale.x = Math.abs(x1 - x0) + .1; T.wA.position.x = (x0 + x1) / 2; T.wB.position.x = x1; T.wB.visible = T.wA.visible = A.out > .02;
    var hop = Math.abs(PX[T.best] - A.flagX); T.flag.position.set(A.flagX + .6, Math.min(.6, hop * .5), -.52); T.pole.scale.y = A.flagY; T.pole.position.y = A.flagY / 2; T.cloth.position.y = A.flagY - .23;
    T.batM.color.copy(col(C.paper)).lerp(col(C.brick), A.heat * .85);
    for (i = 0; i < 10; i++) T.cells[i].material.color.copy(col(C.pale)).lerp(col(C.ochre), Math.max(0, Math.min(1, A.out * 10 - i)));
    if (moving) R.shadowMap.needsUpdate = true;
    if (!reduce) {
      T.rotors[0].rotation.z = -time * .9; T.rotors[1].rotation.z = -time * 1.1 - 1;
      var sh = Math.max(0, A.heat - .25) * .03; T.bat.position.x = BX + Math.sin(time * 47) * sh; T.bat.rotation.z = Math.sin(time * 39 + 1) * sh * .35;
      var n = A.heat > .32 ? Math.round((A.heat - .32) * 13) : 0;
      T.puffs.forEach(function (p, k) { var f = (time * .34 + k / 9) % 1; p.visible = k < n; p.position.set(-.8 + (k * 7 % 9) * .2 + f * .3, 1.45 + f * 1.05, 0); p.scale.setScalar(.35 + f * 1.1); p.material.opacity = .42 * Math.sin(f * 3.14); });
    }
    return reduce ? moving : moving || "idle";
  }

  /* ================= flow (and roles) ================= */
  var ST = [], F = { step: 0, camZ: 0, marks: null, layout: "", links: new THREE.Group(), retry: new THREE.Group(), learn: new THREE.Group(), lines: new THREE.Group(), tok: { x: 0, z: 0, y: 0 }, mode: "flow", swap: 0, back: 0 };
  (function () {
    var g = G.flow, cube = rbox(.9, .74, .9, .07), ball = new THREE.SphereGeometry(.44, 28, 20);
    g.add(F.links, F.retry, F.learn, F.lines);
    function st(build) { var o = { g: new THREE.Group(), mats: [], up: 0, mix: 0, x: 0, z: 0 }; g.add(o.g); o.base = put(o.g, rbox(1.7, .2, 1.72, .06), C.paper, 0, -.1, .06); o.body = new THREE.Group(); o.g.add(o.body); o.body.position.z = -.24; build(o.body, o); o.g.traverse(function (m) { if (m.isMesh) { m.userData.c = m.material.color.clone(); o.mats.push(m); } }); ST.push(o); }
    function person(b, x, z, s, c) { var p = new THREE.Group(); p.position.set(x, 0, z); p.scale.setScalar(s); b.add(p); put(p, new THREE.CylinderGeometry(.16, .34, .78, 24), c || C.ink, 0, .39, 0); put(p, new THREE.SphereGeometry(.22, 24, 18), c || C.ink, 0, .95, 0); return p; }
    F.person = person;
    st(function (b) { put(b, rbox(.42, .42, .42, .05), C.green, -.46, .21, .12); put(b, rbox(.42, .66, .42, .05), C.green, .02, .33, -.12); put(b, rbox(.42, .32, .42, .05), C.green, .48, .16, .14); });      // price, weather, sensors
    st(function (b) { [.35, .35, .15, .15].forEach(function (w, i) { put(b, rbox(.26, w * 2.6, .5, .03), C.green, -.48 + i * .32, w * 1.3, 0); }); });                                                     // the four signal weights
    st(function (b) { put(b, ball, C.ochre, 0, .47, 0); });
    st(function (b, o) { put(b, cube, C.green, 0, .37, 0); o.mod = put(b, rbox(.56, .3, .56, .04), "#7FA98A", 0, .87, 0); });
    st(function (b) { put(b, ball, C.ochre, -.38, .4, 0).scale.setScalar(.82); put(b, ball, "#C08A3C", .4, .4, 0).scale.setScalar(.82); });
    st(function (b) { put(b, rbox(.6, .74, .7, .05), C.green, -.37, .37, 0); put(b, rbox(.6, .74, .7, .05), C.green, .37, .37, 0); });
    st(function (b, o) { put(b, rbox(.2, 1, .3, .03), C.green, -.55, .5, 0); put(b, rbox(.2, 1, .3, .03), C.green, .55, .5, 0); put(b, rbox(1.3, .2, .3, .03), C.green, 0, 1.06, 0); o.bar = put(b, rbox(.92, .12, .12, .02), C.brick, 0, .45, 0); });
    st(function (b) { person(b, 0, -.05, 1); });
    F.slip = new THREE.Group(); g.add(F.slip); F.cards = [];
    [0, 1, 2].forEach(function (i) { var c = new THREE.Group(); F.slip.add(c); put(c, rbox(.34, .44, .035, .012), "#FFFFFF", 0, .24, 0); put(c, rbox(.22, .05, .01, .003), [C.green, C.ochre, C.brick][i], 0, .34, .022, false); put(c, rbox(.22, .03, .01, .003), C.pale, 0, .24, .022, false); put(c, rbox(.22, .03, .01, .003), C.pale, 0, .16, .022, false); F.cards.push(c); });
    ST.forEach(function (o) {                                               // the drawing: same shapes as lines only
      var d = new THREE.Group(); o.draw = d; F.lines.add(d); o.g.updateMatrixWorld(true);
      var inv = new THREE.Matrix4().copy(o.g.matrixWorld).invert();
      o.mats.forEach(function (m) { var e = new THREE.LineSegments(m.geometry.type === "SphereGeometry" ? new THREE.EdgesGeometry(new THREE.SphereGeometry(m.geometry.parameters.radius, 12, 7), 1) : m.geometry.type === "CylinderGeometry" ? new THREE.EdgesGeometry(new THREE.CylinderGeometry(m.geometry.parameters.radiusTop, m.geometry.parameters.radiusBottom, m.geometry.parameters.height, 9), 1) : new THREE.EdgesGeometry(m.geometry, 32), F.lm || (F.lm = new THREE.LineBasicMaterial({ color: col("#2F5E46") }))); e.matrixAutoUpdate = false; e.matrix.copy(inv).multiply(m.matrixWorld); d.add(e); });
    });
    F.sheet = put(F.lines, new THREE.BoxGeometry(1, .03, 1), new THREE.MeshLambertMaterial({ color: col("#FFFFFF"), transparent: true, opacity: .55, depthWrite: false }), 0, -.24, 0, false); F.sheet.receiveShadow = false;
  })();
  function curve(a, b, h, bow) { return new THREE.QuadraticBezierCurve3(new THREE.Vector3(a.x, .2, a.z), new THREE.Vector3((a.x + b.x) / 2 + bow, h, (a.z + b.z) / 2), new THREE.Vector3(b.x, .2, b.z)); }
  function dashes(grp, cv, c) { while (grp.children.length) { grp.children[0].geometry.dispose(); grp.remove(grp.children[0]); } var n = Math.round(cv.getLength() / .34), geo = rbox(.09, .09, .2, .02), m = mat(c), i; for (i = 1; i < n; i++) { var p = cv.getPointAt(i / n), t = cv.getTangentAt(i / n), o = put(grp, geo, m, p.x, p.y, p.z, false); o.lookAt(p.clone().add(t)); } grp.userData.cv = cv; }
  function layout(name) {
    if (F.layout === name) return; F.layout = name;
    var tall = name === "tall", dx = tall ? 3.1 : 2.55, dz = tall ? 2.42 : 2.9, i, o;
    for (i = 0; i < 8; i++) { o = ST[i]; var n = tall ? 2 : 4, row = Math.floor(i / n), c = i % n; if (row % 2) c = n - 1 - c; o.x = (c - (n - 1) / 2) * dx; o.z = (row - (8 / n - 1) / 2) * dz; o.g.position.set(o.x, 0, o.z); o.draw.position.set(o.x, 0, o.z); }
    while (F.links.children.length) { F.links.children[0].geometry.dispose(); F.links.remove(F.links.children[0]); }
    var lm = mat("#B5C0AA"), am = mat(C.green), arrow = new THREE.CylinderGeometry(.21, .21, .06, 3);
    for (i = 0; i < 7; i++) { var a = ST[i], b = ST[i + 1], L = Math.hypot(b.x - a.x, b.z - a.z), k = put(F.links, rbox(.3, .06, L, .02), lm, (a.x + b.x) / 2, -.16, (a.z + b.z) / 2, false); k.rotation.y = Math.atan2(b.x - a.x, b.z - a.z); var w = put(F.links, arrow, am, k.position.x, -.12, k.position.z, false); w.rotation.y = k.rotation.y; }
    dashes(F.retry, curve(ST[6], ST[2], tall ? 2.6 : 2.6, tall ? 1.6 : 0), C.brick);
    dashes(F.learn, curve(ST[7], ST[2], 3.4, 0), C.ochre);
    F.sheet.scale.set(dx * (n - 1) + 2.1, 1, dz * (8 / n - 1) + 2.2);
    F.tok.x = ST[F.step].x; F.tok.z = ST[F.step].z;
    R.shadowMap.needsUpdate = true;
  }
  function stepFlow(dt, time) {
    var moving = false, roles = F.mode === "roles", i;
    F.lines.visible = roles; F.slip.visible = !roles && F.mode !== "swap"; F.retry.visible = F.mode === "flow"; F.learn.visible = F.mode === "learn"; F.lines.position.y = 3.7;
    for (i = 0; i < 8; i++) {
      var o = ST[i], on = roles || i === F.step || (F.mode === "learn" && i === 2), u = near(o.up, on && !roles ? .2 : 0, dt, 8), m = near(o.mix, on ? 0 : .62, dt, 8);
      if (u !== o.up || m !== o.mix || o.fresh) { moving = true; o.fresh = 0; o.up = u; o.mix = m; o.g.position.y = u; o.mats.forEach(function (q) { q.material.color.copy(q.userData.c).lerp(PALE, m); }); }
    }
    var s = ST[F.step], tx = s.x, tz = s.z, d = Math.hypot(tx - F.tok.x, tz - F.tok.z), nx = near(F.tok.x, tx, dt, 5), nz = near(F.tok.z, tz, dt, 5); if (nx !== F.tok.x || nz !== F.tok.z) moving = true; F.tok.x = nx; F.tok.z = nz;
    var sx = nx, sz = nz + .34, sy = s.up + Math.min(.9, d * .5);
    if (F.back > 0 && !reduce) {                                            // retry: the slips travel back to the proposer once, then return
      F.back = Math.max(0, F.back - dt / 4.2); moving = true; var f = 1 - F.back, q = f < .12 ? 0 : f < .5 ? (f - .12) / .38 : f < .62 ? 1 : 1 - (f - .62) / .38, p = F.retry.userData.cv.getPointAt(Math.max(0, Math.min(1, q)));
      if (q > 0) { sx = p.x; sz = p.z + .34 * (1 - Math.min(1, q * 6)); sy = Math.max(s.up, p.y); }
    }
    F.slip.position.set(sx, sy, sz);
    F.cards.forEach(function (c, k) { c.children[1].material.color.copy(!F.marks || F.marks[k] === 2 ? c.userData.c || (c.userData.c = col(C.ochre)) : col(F.marks[k] ? C.green : C.brick)); c.visible = F.step >= 2 || k === 1; c.position.x = F.step >= 2 ? (k - 1) * .4 : 0; });
    var mod = ST[3].mod, live = false;
    if (F.mode === "swap" && !reduce) { live = true; var w = (time % 3) / 3, e = w < .3 ? 0 : w < .5 ? (w - .3) / .2 : w < .6 ? 1 : w < .8 ? 1 - (w - .6) / .2 : 0; mod.position.y = .87 + e * .7; var kind = Math.floor(time / 3 + .45) % 3; if (kind !== F.swap) { F.swap = kind; mod.geometry = MODS[kind]; mod.userData.c = col(["#7FA98A", "#5E7E98", "#C9A24F"][kind]); ST[3].fresh = 1; } R.shadowMap.needsUpdate = true; }
    else if (F.swap || mod.position.y !== .87) { F.swap = 0; mod.geometry = MODS[0]; mod.userData.c = col("#7FA98A"); mod.position.y = .87; ST[3].fresh = 1; moving = true; }
    if (F.mode === "learn" && !reduce) { live = true; var cv = F.learn.userData.cv, n = F.learn.children.length; F.learn.children.forEach(function (b, k) { var v = ((k + 1) / (n + 1) + time * .09) % 1, p2 = cv.getPointAt(v); b.position.copy(p2); b.lookAt(p2.clone().add(cv.getTangentAt(v))); }); }
    if (moving) R.shadowMap.needsUpdate = true;
    return moving || live;
  }
  var PALE = col("#DDE2D5"), MODS = [ST[3].mod.geometry, new THREE.CylinderGeometry(.3, .3, .34, 28), new THREE.ConeGeometry(.34, .44, 4)];

  /* ================= result ================= */
  var W = { rise: 0 };
  (function () {
    var g = G.result, geo = rbox(.84, .5, .84, .06), rows = [6, 6, 5, 6], r, c;
    put(g, rbox(6.8, .2, 5, .08), C.land, 0, -.1, 0);
    for (r = 0; r < 4; r++) for (c = 0; c < rows[r]; c++) {
      var x = (c - (rows[r] - 1) / 2) * 1.06, z = (r - 1.5) * 1.14;
      if (r === 2 && c === 2) { W.box = put(g, rbox(.96, 1, .96, .06), C.ochre, x, .5, z); W.team = new THREE.Group(); g.add(W.team); [[-.24, .1], [.24, .1], [0, -.2]].forEach(function (p, i) { F.person(W.team, p[0], p[1], .5, i === 2 ? C.green : C.ink); }); }
      else put(g, geo, C.paper, x, .25, z);
    }
  })();
  function stepResult(dt) { var n = near(W.rise, 1, dt, 2.6), m = n !== W.rise; W.rise = n; var h = .5 + 1.75 * n; W.box.scale.y = h; W.box.position.y = h / 2; W.team.position.set(0, h, .57); if (m) R.shadowMap.needsUpdate = true; return m; }

  /* ================= camera ================= */
  var view = "", vw = 1, vh = 1, yaw = 0, yawT = 0, look = new THREE.Vector3(), dist = 20, V = new THREE.Vector3(), dirty = true;
  function win() {                                                          // on a phone the camera shows the rows around the current step
    var k = vw >= 700 || vh / vw > 1.12 ? 4 : vh / vw > .92 ? 3 : vh / vw > .6 ? 2 : 1, row = Math.floor(F.step / 2), a = Math.max(0, Math.min(4 - k, k === 3 ? row - 1 : row));
    return { half: (k - 1) * 1.21 + .98, z: (a + (k - 1) / 2 - 1.5) * 2.42 };
  }
  function frameSpec() {
    if (view === "try") return { box: [-3.25, 3.25, -PLATE - UH * 2.9, UH * 10 + .6, -2.9, .9], el: .27, az: .16, pad: [12, 14, 8, vw < 700 ? 28 : 60] };
    if (view === "result") return { box: [-3.4, 3.4, -.2, 2.9, -2.5, 2.5], el: .5, az: .3, pad: [14, 14, 10, 10] };
    var t = F.layout === "tall", X = t ? 2.45 : 4.7, Z = t ? 4.55 : 2.4;
    if (view === "roles") return { box: [-X, X, -.2, 4.7, -Z, Z], el: .4, az: .3, pad: [10, 10, 6, 6] };
    if (t && F.mode === "flow") { var w = win(); return { box: [-2.6, 2.6, -.2, .9, F.camZ - w.half, F.camZ + w.half], el: .9, az: 0, pad: [8, 8, 8, 8] }; }
    return { box: [-X, X, -.2, .9, -Z, Z], el: t ? .9 : .74, az: 0, pad: [8, 8, 10, 10] };
  }
  function aim() {
    var s = frameSpec(), b = s.box, az = s.az + yaw, dir = new THREE.Vector3(Math.sin(az) * Math.cos(s.el), Math.sin(s.el), Math.cos(az) * Math.cos(s.el)), k, i;
    cam.aspect = vw / vh; cam.updateProjectionMatrix();
    look.set((b[0] + b[1]) / 2, (b[2] + b[3]) / 2, (b[4] + b[5]) / 2); dist = 20;
    var rx = 2 - 2 * (s.pad[0] + s.pad[1]) / vw, ry = 2 - 2 * (s.pad[2] + s.pad[3]) / vh, cx = (s.pad[0] - s.pad[1]) / vw, cy = (s.pad[3] - s.pad[2]) / vh, tan = Math.tan(cam.fov * Math.PI / 360);
    for (k = 0; k < 14; k++) {
      cam.position.copy(look).addScaledVector(dir, dist); cam.lookAt(look); cam.updateMatrixWorld();
      var x0 = 9, x1 = -9, y0 = 9, y1 = -9;
      for (i = 0; i < 8; i++) { V.set(b[i & 1], b[2 + (i >> 1 & 1)], b[4 + (i >> 2 & 1)]).project(cam); x0 = Math.min(x0, V.x); x1 = Math.max(x1, V.x); y0 = Math.min(y0, V.y); y1 = Math.max(y1, V.y); }
      var e = cam.matrixWorld.elements, ox = ((x0 + x1) / 2 - cx) * tan * cam.aspect * dist, oy = ((y0 + y1) / 2 - cy) * tan * dist;
      look.x += e[0] * ox + e[4] * oy; look.y += e[1] * ox + e[5] * oy; look.z += e[2] * ox + e[6] * oy;
      dist *= Math.max((x1 - x0) / rx, (y1 - y0) / ry);
    }
    cam.position.copy(look).addScaledVector(dir, dist); cam.lookAt(look); cam.updateMatrixWorld();
  }
  function project(x, y, z) { V.set(x, y, z).project(cam); return [(V.x + 1) / 2 * vw, (1 - V.y) / 2 * vh]; }

  /* ================= loop ================= */
  var raf = 0, last = 0, clock = 0, skip = 0;
  function tick(now) {
    raf = 0; if (document.hidden || !view) return;
    var dt = Math.min(.05, (now - last) / 1000 || .016);
    if (skip && now - last < 30) { wake(); return; }                        // only the windmills turning: half rate is enough
    last = now; clock += dt;
    var y = near(yaw, yawT, dt, 10), turn = y !== yaw || dirty; yaw = y;
    var m = view === "try" ? stepTry(dt, clock) : view === "result" ? stepResult(dt) : stepFlow(dt, clock);
    if (view === "flow" && F.layout === "tall" && F.mode === "flow") { var cz = near(F.camZ, win().z, dt, 5); if (cz !== F.camZ) { F.camZ = cz; turn = m = true; } }
    if (turn) aim(); dirty = false;
    R.render(scene, cam); opt.onframe(view);
    skip = m === "idle" && !turn; if (m || y !== yawT) wake();
  }
  function wake() { if (!raf) raf = requestAnimationFrame(tick); }
  document.addEventListener("visibilitychange", function () { last = performance.now(); wake(); });

  var drag = null;
  canvas.addEventListener("pointerdown", function (e) { drag = { x: e.clientX, y: yawT }; });
  window.addEventListener("pointermove", function (e) { if (!drag) return; yawT = Math.max(-.6, Math.min(.6, drag.y - (e.clientX - drag.x) * .006)); skip = 0; wake(); });
  ["pointerup", "pointercancel"].forEach(function (n) { window.addEventListener(n, function () { drag = null; }); });

  return {
    show: function (v) {
      view = v; yaw = yawT = 0; G.try.visible = v === "try"; G.flow.visible = v === "flow" || v === "roles"; G.result.visible = v === "result";
      if (v === "result") W.rise = 0; if (v === "roles") { F.mode = "roles"; } this.fit(); R.shadowMap.needsUpdate = true;
    },
    fit: function () { if (G.flow.visible) layout(view === "roles" ? "wide" : vw < 560 || vw / vh < 1.3 ? "tall" : "wide"); UH = Math.max(.23, Math.min(.42, .41 * vh / vw)); dirty = true; skip = 0; wake(); },
    size: function (w, h) { vw = Math.max(1, w); vh = Math.max(1, h); R.setSize(vw, vh, false); this.fit(); },
    sign: function (text) {                                                  // the banner over the recommended output
      var c = T.tex.image, x = c.getContext("2d"); x.fillStyle = C.ochre; x.fillRect(0, 0, 256, 100); x.fillStyle = "#231A08"; x.font = "800 62px Pretendard, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, 128, 54); T.tex.needsUpdate = true; wake();
    },
    setTry: function (d, sel, best) { T.data = d; T.sel = sel; T.best = best; T.fail = d[sel].adjFail; T.ratio = d[sel].ratio; skip = 0; wake(); },
    setFlow: function (step, mode, marks, again) { var was = F.mode; F.step = step; F.mode = mode || "flow"; F.marks = marks || null; if (was !== F.mode) dirty = true; F.back = F.mode === "flow" && step === 6 && again ? 1 : 0; wake(); },
    column: function (i) { var s = stacks[i], top = project(s.x, s.top + .12, s.z), base = project(s.x, -PLATE / 2, s.z + .68), l = project(s.x - .8, 0, s.z), r = project(s.x + .8, 0, s.z); return { top: top, base: base, w: r[0] - l[0] }; },
    battery: function () { return project(BX, 1.5, -2.1); },
    station: function (i) { var p = project(ST[i].x, ST[i].up, ST[i].z + .66), t = F.layout === "tall" && F.mode === "flow"; p.push(!t || Math.abs(ST[i].z - win().z) <= win().half); return p; },
    tier: function (i) { return i ? project(-4.6, 3.6, 2.5) : project(-4.6, -.2, 2.5); },
    winner: function () { return project(0, .5 + 1.75 * W.rise + .75, .57); }
  };
};
