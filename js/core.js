// Chiffon BD core: pure data + math, no DOM. Browser (window.ChiffonCore) and Node (module.exports).
(function (root) {
  "use strict";
  var FACTS = [
    { id:"weave", en:{t:"Chiffon is a construction, not a fibre", b:"Chiffon names how the cloth is built — fine, highly twisted yarns in a plain weave — not what the yarns are made of. Silk, polyester, nylon and viscose chiffon share the construction in different fibres, so a label that only says “chiffon” does not tell you the fibre."}, bn:{t:"শিফন একটি গঠন, তন্তু নয়", b:"শিফন বলতে কাপড়ের গঠন বোঝায় — প্লেইন বুননে সূক্ষ্ম, বেশি পাকানো সুতো — সুতো কী দিয়ে তৈরি তা নয়। সিল্ক, পলিয়েস্টার, নাইলন ও ভিসকোস শিফন একই গঠন, ভিন্ন তন্তু। তাই শুধু “শিফন” লেখা লেবেল তন্তুর নাম বলে না।"}, src:"Textile references on chiffon construction (checked 2026-12-29)" },
    { id:"twist", en:{t:"Alternating S- and Z-twist makes the pucker", b:"Chiffon yarns are twisted hard, alternating S-twist (clockwise) and Z-twist (counter-clockwise) in warp and weft. When that twist relaxes it gives the cloth its fine puckered, slightly grainy surface and fluid drape."}, bn:{t:"S ও Z পাকের বদলেই কুঁচকানো ভাব", b:"শিফনের সুতো জোরে পাকানো হয়, টানা ও পড়েনে পর্যায়ক্রমে S-পাক (ঘড়ির কাঁটার দিকে) ও Z-পাক (বিপরীতে)। সেই পাক ছাড়লে কাপড়ে সূক্ষ্ম কুঁচকানো, হালকা দানাদার পৃষ্ঠ ও নরম ঝুল আসে।"}, src:"Chiffon fabric guides — S/Z twist (checked 2026-12-29)" },
    { id:"weight", en:{t:"Among the lightest woven fabrics: about 30–60 GSM", b:"Chiffon is commonly quoted around 30–60 grams per square metre — one of the lightest woven cloths. Heavier polyester versions exist, so treat any single GSM figure as supplier data to check, not a definition."}, bn:{t:"সবচেয়ে হালকা বোনা কাপড়ের একটি: প্রায় ৩০–৬০ GSM", b:"শিফন সাধারণত প্রতি বর্গমিটারে প্রায় ৩০–৬০ গ্রাম বলা হয় — সবচেয়ে হালকা বোনা কাপড়গুলোর একটি। ভারী পলিয়েস্টার সংস্করণও আছে, তাই যেকোনো একক GSM সংখ্যাকে সরবরাহকারীর তথ্য হিসেবে যাচাই করুন, সংজ্ঞা হিসেবে নয়।"}, src:"Chiffon weight references, 30–60 GSM; supplier ranges vary (checked 2026-12-29)" },
    { id:"sheer", en:{t:"Sheer by design — plan the lining", b:"Fine yarns in an open plain weave let light through, so chiffon is semi-transparent and usually needs a lining, slip or layering in a garment. The Layers tab models how stacking layers cuts that transparency."}, bn:{t:"নকশাতেই স্বচ্ছ — লাইনিং ভেবে রাখুন", b:"খোলা প্লেইন বুননে সূক্ষ্ম সুতো আলো যেতে দেয়, তাই শিফন আধা-স্বচ্ছ এবং পোশাকে সাধারণত লাইনিং, স্লিপ বা স্তর লাগে। স্তর ট্যাবে দেখুন স্তর বাড়ালে স্বচ্ছতা কীভাবে কমে।"}, src:"Chiffon property references (checked 2026-12-29)" },
    { id:"name", en:{t:"From French “chiffe” — cloth, rag", b:"The word chiffon comes from the French chiffe, meaning cloth or rag. The fabric is traced to 18th-century France, where it was made only from silk and worn as a luxury."}, bn:{t:"ফরাসি “chiffe” থেকে — কাপড়, ন্যাকড়া", b:"শিফন শব্দটি এসেছে ফরাসি chiffe থেকে, অর্থ কাপড় বা ন্যাকড়া। কাপড়টির উৎস ১৮শ শতকের ফ্রান্সে, যেখানে এটি শুধু সিল্ক দিয়ে হতো এবং বিলাসিতা হিসেবে পরা হতো।"}, src:"Chiffon history/etymology references (checked 2026-12-29)" },
    { id:"synthetic", en:{t:"Nylon (1938) and polyester (1958) made it everyday", b:"Chiffon was silk-only until nylon arrived in 1938; polyester chiffon from 1958 made it cheap and easy-care. Today most chiffon on the market is polyester, while silk chiffon remains the luxury standard."}, bn:{t:"নাইলন (১৯৩৮) ও পলিয়েস্টার (১৯৫৮) একে দৈনন্দিন করেছে", b:"১৯৩৮ সালে নাইলন আসার আগে শিফন ছিল শুধু সিল্কের; ১৯৫৮ সাল থেকে পলিয়েস্টার শিফন একে সস্তা ও সহজ-যত্নের করেছে। আজ বাজারের বেশিরভাগ শিফন পলিয়েস্টার, আর সিল্ক শিফনই বিলাসিতার মান।"}, src:"Chiffon history references — nylon 1938, polyester 1958 (checked 2026-12-29)" },
    { id:"bd", en:{t:"Chiffon in Bangladesh: saree, dupatta, three-piece", b:"In Bangladesh chiffon is sold and sewn mainly as sarees, dupattas, kurtis and salwar-kameez / three-piece sets, and Dhaka fashion writing has long treated the chiffon saree (about seven yards) as a hot-weather festive staple. Ask the seller for fibre and GSM before buying."}, bn:{t:"বাংলাদেশে শিফন: শাড়ি, ওড়না, থ্রি-পিস", b:"বাংলাদেশে শিফন মূলত শাড়ি, ওড়না, কুর্তি ও সালোয়ার-কামিজ / থ্রি-পিস হিসেবে বিক্রি ও সেলাই হয়, আর ঢাকার ফ্যাশন লেখায় শিফন শাড়ি (প্রায় সাত গজ) গরমের উৎসবের পোশাক হিসেবে দীর্ঘদিন ধরে এসেছে। কেনার আগে বিক্রেতাকে তন্তু ও GSM জিজ্ঞেস করুন।"}, src:"Smart eShop BD chiffon page; The Daily Star lifestyle, chiffon sari (2012) (checked 2026-12-29) — retailer/press claims, not audited" },
    { id:"care", en:{t:"Care follows the fibre; edges fray fast", b:"Silk chiffon wants dry cleaning or a cool hand wash; polyester chiffon often tolerates a gentle cool wash in a mesh bag. Never wring either. Cut edges fray quickly, so hems are usually fine rolled hems and seams French seams."}, bn:{t:"যত্ন তন্তু অনুযায়ী; কিনারা দ্রুত খুলে যায়", b:"সিল্ক শিফনে ড্রাই ক্লিন বা ঠান্ডা পানিতে হাতে ধোয়া; পলিয়েস্টার শিফন প্রায়ই মেশ ব্যাগে হালকা ঠান্ডা ধোয়া সহ্য করে। কোনোটাই মোচড়াবেন না। কাটা কিনারা দ্রুত খুলে যায়, তাই হেম সাধারণত সূক্ষ্ম রোলড হেম ও সিম ফ্রেঞ্চ সিম হয়।"}, src:"Chiffon care/sewing references (checked 2026-12-29)" }
  ];
  var TYPES = [
    { id:"silk", kind:"fibre", en:{n:"Silk chiffon", d:"The original: mulberry silk, best drape and breathability, costly and delicate. Sarees, bridal overlays, scarves. Dry clean or cool hand wash."}, bn:{n:"সিল্ক শিফন", d:"আসলটি: মালবেরি সিল্ক, সেরা ঝুল ও বাতাস চলাচল, দামি ও নাজুক। শাড়ি, ব্রাইডাল ওভারলে, স্কার্ফ। ড্রাই ক্লিন বা ঠান্ডা পানিতে হাতে ধুয়ে।"} },
    { id:"poly", kind:"fibre", en:{n:"Polyester chiffon", d:"The market standard: affordable, wrinkle-resistant, easy care, but traps heat more than silk. Dupattas, three-piece sets, overlays."}, bn:{n:"পলিয়েস্টার শিফন", d:"বাজারের মান: সাশ্রয়ী, কুঁচকানো-প্রতিরোধী, সহজ যত্ন, কিন্তু সিল্কের চেয়ে গরম আটকে রাখে। ওড়না, থ্রি-পিস, ওভারলে।"} },
    { id:"nylon", kind:"fibre", en:{n:"Nylon chiffon", d:"Resilient and strong for its weight since 1938; used in veils, overlays and costume layers. Check heat limits on the label."}, bn:{n:"নাইলন শিফন", d:"১৯৩৮ সাল থেকে ওজনের তুলনায় শক্ত ও টেকসই; ঘোমটা, ওভারলে ও কস্টিউম স্তরে ব্যবহৃত। লেবেলে তাপের সীমা দেখুন।"} },
    { id:"viscose", kind:"fibre", en:{n:"Viscose / rayon chiffon", d:"Cellulose-based, softer hand and better moisture feel than polyester, weaker when wet. Blouses and draped dresses."}, bn:{n:"ভিসকোস / রেয়ন শিফন", d:"সেলুলোজ-ভিত্তিক, পলিয়েস্টারের চেয়ে নরম হাত ও আর্দ্রতা-অনুভূতি ভালো, ভিজলে দুর্বল। ব্লাউজ ও ঝুলন্ত ড্রেস।"} },
    { id:"crinkle", kind:"finish", en:{n:"Crinkle chiffon", d:"A crepe-like crinkled surface from the high-twist yarns; hides wrinkles and adds texture. Sarees and dupattas."}, bn:{n:"ক্রিঙ্কল শিফন", d:"বেশি পাকানো সুতো থেকে ক্রেপ-ধাঁচের কুঁচকানো পৃষ্ঠ; কুঁচকানো লুকায় ও টেক্সচার যোগ করে। শাড়ি ও ওড়না।"} },
    { id:"printed", kind:"finish", en:{n:"Printed chiffon", d:"Flat chiffon carrying prints — florals and borders for sarees and three-piece sets. Check print rub-fastness before bulk cutting."}, bn:{n:"প্রিন্টেড শিফন", d:"প্রিন্টসহ সমতল শিফন — শাড়ি ও থ্রি-পিসের জন্য ফুল ও বর্ডার। বাল্ক কাটার আগে প্রিন্টের ঘষা-স্থায়িত্ব যাচাই করুন।"} },
    { id:"double", kind:"finish", en:{n:"Double / heavy chiffon", d:"Woven heavier and more opaque than standard chiffon, so it may need less lining. Still ask for the GSM — “double” is a trade name, not a standard."}, bn:{n:"ডাবল / ভারী শিফন", d:"সাধারণ শিফনের চেয়ে ভারী ও কম স্বচ্ছ বোনা, তাই লাইনিং কম লাগতে পারে। তবু GSM জিজ্ঞেস করুন — “ডাবল” বাণিজ্যিক নাম, কোনো মান নয়।"} },
    { id:"georgette-look", kind:"finish", en:{n:"Georgette (look-alike)", d:"Chiffon's heavier cousin: same crepe-twist family, denser and more opaque, springier drape. Sellers mix the names — compare GSM and sheerness side by side."}, bn:{n:"জর্জেট (দেখতে কাছাকাছি)", d:"শিফনের ভারী আত্মীয়: একই ক্রেপ-পাক পরিবার, ঘন ও কম স্বচ্ছ, বেশি স্প্রিং-ঝুল। বিক্রেতারা নাম মেশান — পাশাপাশি GSM ও স্বচ্ছতা তুলনা করুন।"} }
  ];
  var QUIZ = [
    { en:{q:"Chiffon is best described as…", o:["A fibre","A plain-weave construction with highly twisted yarns","A brand"], a:1}, bn:{q:"শিফন সবচেয়ে ভালোভাবে বলা যায়…", o:["একটি তন্তু","বেশি পাকানো সুতোয় প্লেইন বুনন গঠন","একটি ব্র্যান্ড"], a:1} },
    { en:{q:"Chiffon's fine pucker comes from…", o:["Alternating S- and Z-twist yarns","Metallic dye","A plastic coating"], a:0}, bn:{q:"শিফনের সূক্ষ্ম কুঁচকানো ভাব আসে…", o:["পর্যায়ক্রমে S ও Z পাকানো সুতো থেকে","ধাতব রং থেকে","প্লাস্টিক আবরণ থেকে"], a:0} },
    { en:{q:"Typical chiffon weight is about…", o:["30–60 GSM","300–400 GSM","900 GSM"], a:0}, bn:{q:"সাধারণ শিফনের ওজন প্রায়…", o:["৩০–৬০ GSM","৩০০–৪০০ GSM","৯০০ GSM"], a:0} },
    { en:{q:"The word chiffon comes from French chiffe, meaning…", o:["Silk","Cloth / rag","Sheer"], a:1}, bn:{q:"শিফন শব্দটি ফরাসি chiffe থেকে, অর্থ…", o:["সিল্ক","কাপড় / ন্যাকড়া","স্বচ্ছ"], a:1} },
    { en:{q:"Which pair made chiffon everyday?", o:["Nylon 1938 + polyester 1958","Cotton + linen","Wool + leather"], a:0}, bn:{q:"কোন জুটি শিফনকে দৈনন্দিন করেছে?", o:["নাইলন ১৯৩৮ + পলিয়েস্টার ১৯৫৮","তুলা + লিনেন","উল + চামড়া"], a:0} },
    { en:{q:"Most chiffon on today's market is…", o:["Silk","Polyester","Cashmere"], a:1}, bn:{q:"আজকের বাজারের বেশিরভাগ শিফন…", o:["সিল্ক","পলিয়েস্টার","কাশ্মীরি উল"], a:1} },
    { en:{q:"A chiffon garment usually needs…", o:["A lining, slip or layers","A stiff canvas","Nothing — it is opaque"], a:0}, bn:{q:"শিফন পোশাকে সাধারণত লাগে…", o:["লাইনিং, স্লিপ বা স্তর","শক্ত ক্যানভাস","কিছুই না — এটি অস্বচ্ছ"], a:0} },
    { en:{q:"Cut chiffon edges…", o:["Never fray","Fray quickly — use rolled / French seams","Melt shut"], a:1}, bn:{q:"কাটা শিফনের কিনারা…", o:["কখনো খোলে না","দ্রুত খুলে যায় — রোলড / ফ্রেঞ্চ সিম করুন","গলে বন্ধ হয়ে যায়"], a:1} }
  ];
  function isPos(x){ return typeof x === "number" && isFinite(x) && x > 0; }
  // Fabric planner: pieces x metres/piece, width (m), GSM, optional price per metre.
  function planFabric(pieces, metresPerPiece, widthM, gsm, pricePerMetre) {
    if (!isPos(pieces) || Math.floor(pieces) !== pieces) return { error: "pieces" };
    if (!isPos(metresPerPiece) || metresPerPiece > 100) return { error: "metresPerPiece" };
    if (!isPos(widthM) || widthM > 10) return { error: "widthM" };
    if (!isPos(gsm) || gsm > 2000) return { error: "gsm" };
    var totalMetres = pieces * metresPerPiece;
    var areaM2 = totalMetres * widthM;
    var weightKg = areaM2 * gsm / 1000;
    var out = { totalMetres: totalMetres, areaM2: areaM2, weightKg: weightKg, kgPerPiece: weightKg / pieces };
    if (pricePerMetre !== null && pricePerMetre !== undefined && pricePerMetre !== "") {
      if (!isPos(Number(pricePerMetre))) return { error: "pricePerMetre" };
      out.cost = totalMetres * Number(pricePerMetre);
      out.costPerPiece = out.cost / pieces;
    }
    return out;
  }
  // Layer opacity model: one layer transmits t (0-1); n identical layers transmit t^n.
  // Simplified model, not a lab measurement. Sheer band from GSM is a labelled estimate.
  function layerModel(singleTransmittancePct, layers, gsm) {
    if (!isPos(singleTransmittancePct) || singleTransmittancePct >= 100) return { error: "transmittance" };
    if (!isPos(layers) || Math.floor(layers) !== layers || layers > 20) return { error: "layers" };
    if (!isPos(gsm) || gsm > 2000) return { error: "gsm" };
    var t = singleTransmittancePct / 100;
    var total = Math.pow(t, layers);
    var band = gsm < 35 ? "very sheer" : gsm <= 60 ? "classic chiffon sheer" : "heavy / double-chiffon range";
    return { layers: layers, singlePct: singleTransmittancePct,
      totalTransmittancePct: total * 100, opacityPct: (1 - total) * 100,
      stackedGsm: gsm * layers, band: band };
  }
  function gsmToOzPerYd2(gsm){ if (!isPos(gsm)) return { error:"gsm" }; return { oz: gsm / 33.9057 }; }
  function ozToGsm(oz){ if (!isPos(oz)) return { error:"oz" }; return { gsm: oz * 33.9057 }; }
  var LOG_KINDS = ["buy","use","garments"];
  function validateLogEntry(e, todayStr) {
    if (!e || typeof e !== "object") return "entry";
    if (LOG_KINDS.indexOf(e.kind) < 0) return "kind";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date || "")) return "date";
    if (todayStr && e.date > todayStr) return "future";
    if (!isPos(Number(e.metres)) || Number(e.metres) > 1000000) return "metres";
    if (e.note !== undefined && (typeof e.note !== "string" || e.note.length > 120)) return "note";
    return null;
  }
  function logTotals(entries) {
    var t = { buy:0, use:0, garments:0, balance:0, count: entries.length };
    entries.forEach(function(e){ t[e.kind] += Number(e.metres); });
    t.balance = t.buy - t.use - t.garments;
    return t;
  }
  function validateImport(obj, todayStr) {
    if (!obj || obj.app !== "chiffon-bd" || !Array.isArray(obj.log)) return "shape";
    for (var i = 0; i < obj.log.length; i++) { var err = validateLogEntry(obj.log[i], todayStr); if (err) return err; }
    return null;
  }
  var api = { FACTS:FACTS, TYPES:TYPES, QUIZ:QUIZ, LOG_KINDS:LOG_KINDS,
    planFabric:planFabric, layerModel:layerModel, gsmToOzPerYd2:gsmToOzPerYd2, ozToGsm:ozToGsm,
    validateLogEntry:validateLogEntry, logTotals:logTotals, validateImport:validateImport };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.ChiffonCore = api;
})(typeof window !== "undefined" ? window : globalThis);
