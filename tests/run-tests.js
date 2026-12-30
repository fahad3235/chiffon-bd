"use strict";
const C = require("../js/core.js");
let pass = 0, fail = 0;
function check(name, ok) { ok ? pass++ : fail++; console.log(ok ? "ok" : "FAIL", name); }
function near(a, b, eps) { return Math.abs(a - b) <= (eps || 1e-9); }

check("8 facts", C.FACTS.length === 8);
check("facts bilingual + src", C.FACTS.every(f => f.en.t && f.en.b && f.bn.t && f.bn.b && f.src));
check("fact ids unique", new Set(C.FACTS.map(f => f.id)).size === 8);
check("8 types", C.TYPES.length === 8);
check("types bilingual + kind", C.TYPES.every(t => t.en.n && t.en.d && t.bn.n && t.bn.d && ["fibre","finish"].includes(t.kind)));
check("type ids unique", new Set(C.TYPES.map(t => t.id)).size === 8);
check("8 quiz", C.QUIZ.length === 8);
check("quiz shape", C.QUIZ.every(q => q.en.o.length === 3 && q.bn.o.length === 3 && q.en.a >= 0 && q.en.a < 3 && q.en.a === q.bn.a));
check("no fabricated price in facts", !C.FACTS.some(f => /Tk\s?\d/.test(f.en.b)));

let p = C.planFabric(50, 6.4, 1.12, 45, null);
check("planner metres 320", near(p.totalMetres, 320));
check("planner area 358.4", near(p.areaM2, 358.4));
check("planner weight 16.128kg", near(p.weightKg, 16.128));
check("planner kg/piece", near(p.kgPerPiece, 0.32256));
p = C.planFabric(10, 2, 1.5, 50, 200);
check("planner cost", near(p.cost, 4000) && near(p.costPerPiece, 400));
check("planner rejects 0 pieces", C.planFabric(0, 1, 1, 45).error === "pieces");
check("planner rejects fractional pieces", C.planFabric(1.5, 1, 1, 45).error === "pieces");
check("planner rejects negative gsm", C.planFabric(1, 1, 1, -5).error === "gsm");
check("planner rejects bad price", C.planFabric(1, 1, 1, 45, -1).error === "pricePerMetre");
check("planner empty price ok", C.planFabric(1, 1, 1, 45, "").cost === undefined);

let m = C.layerModel(60, 2, 45);
check("layers 60% x2 = 36% through", near(m.totalTransmittancePct, 36));
check("layers opacity 64%", near(m.opacityPct, 64));
check("layers stacked gsm 90", m.stackedGsm === 90);
check("layers band classic", m.band === "classic chiffon sheer");
check("layers 1 layer identity", near(C.layerModel(60, 1, 45).totalTransmittancePct, 60));
check("layers 3 layers 21.6%", near(C.layerModel(60, 3, 45).totalTransmittancePct, 21.6));
check("band very sheer <35", C.layerModel(80, 1, 30).band === "very sheer");
check("band heavy >60", C.layerModel(40, 1, 80).band === "heavy / double-chiffon range");
check("layers rejects 100%", C.layerModel(100, 2, 45).error === "transmittance");
check("layers rejects 0 layers", C.layerModel(60, 0, 45).error === "layers");
check("layers rejects fractional layers", C.layerModel(60, 1.5, 45).error === "layers");

check("gsm->oz 45", near(C.gsmToOzPerYd2(45).oz, 45 / 33.9057));
check("oz->gsm roundtrip", near(C.ozToGsm(C.gsmToOzPerYd2(45).oz).gsm, 45));
check("gsm rejects 0", C.gsmToOzPerYd2(0).error === "gsm");

check("log valid", C.validateLogEntry({date:"2026-12-29",kind:"buy",metres:32,note:""}, "2026-12-29") === null);
check("log future rejected", C.validateLogEntry({date:"2027-01-01",kind:"buy",metres:1}, "2026-12-29") === "future");
check("log bad kind", C.validateLogEntry({date:"2026-12-29",kind:"x",metres:1}, "2026-12-29") === "kind");
check("log bad metres", C.validateLogEntry({date:"2026-12-29",kind:"buy",metres:0}, "2026-12-29") === "metres");
check("log long note", C.validateLogEntry({date:"2026-12-29",kind:"buy",metres:1,note:"x".repeat(121)}, "2026-12-29") === "note");
let t = C.logTotals([{kind:"buy",metres:100},{kind:"use",metres:64},{kind:"garments",metres:6.4}]);
check("log totals balance", near(t.balance, 29.6) && t.count === 3);
check("import valid", C.validateImport({app:"chiffon-bd",log:[{date:"2026-12-29",kind:"buy",metres:1}]}, "2026-12-29") === null);
check("import wrong app", C.validateImport({app:"satin-bd",log:[]}, "2026-12-29") === "shape");
check("import bad entry", C.validateImport({app:"chiffon-bd",log:[{date:"bad",kind:"buy",metres:1}]}, "2026-12-29") === "date");

console.log(pass + "/" + (pass + fail) + " unit passed");
process.exit(fail ? 1 : 0);
