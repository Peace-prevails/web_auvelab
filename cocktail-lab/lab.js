const $ = (id) => document.getElementById(id);
const ingredients = [
  { id: "rum", name: ["White rum", "白朗姆"], increment: 15, swatch: "#e6d8ac" },
  { id: "lime", name: ["Lime juice", "鲜青柠汁"], increment: 5, swatch: "#bbc44e" },
  { id: "sugar", name: ["Fine sugar", "细砂糖"], increment: 1, swatch: "#faf5e9" },
  { id: "syrup", name: ["Simple syrup", "糖浆"], increment: 5, swatch: "#cda767" },
  { id: "water", name: ["Water", "水"], increment: 5, swatch: "#b9c9c7" }
];
const stage = $("stage");
const instrument = stage.querySelector(".instrument");
const iceCubes = [...stage.querySelectorAll(".ice i")];
const advance = $("advance");
const liquidMotion = createLiquidMotion($("liquid"));
const limits = { liquid: 180, sugar: 8, ice: 4 };
let run = newRun();
let history = [];
let previous = null;
let animationTimer;
let gestureStart;
let stopActivePour;

function newRun() {
  return {
    rum: 0, lime: 0, sugar: 0, syrup: 0, water: 0, undissolved: 0,
    ice: 0, melt: 0, cold: 0, shakes: 0, stirred: 0, chilled: false, served: false
  };
}

function volume(drink) {
  return drink.rum + drink.lime + drink.syrup + drink.water + drink.melt;
}

function amountText(item, value) {
  const unit = item.id === "sugar" ? locale(value === 1 ? "barspoon" : "barspoons", "吧勺") : "mL";
  return value + " " + unit;
}

function act(change, animation) {
  stopActivePour?.();
  history.push({ ...run });
  change();
  if (animation) animate(animation);
  render();
}

function announce(message) {
  $("announcement").textContent = message;
}

function animate(className) {
  stopAnimation();
  void stage.offsetWidth;
  stage.classList.add(className);
  animationTimer = setTimeout(() => stage.classList.remove(className), 600);
}

function stopAnimation() {
  clearTimeout(animationTimer);
  stage.classList.remove("stirring", "shaking", "adding-ice", "adding-liquid");
}

function addIngredient(item, amount) {
  const before = volume(run);
  run[item.id] += amount;
  if (item.id === "sugar") run.undissolved += amount;
  else run.cold *= before / volume(run);
}

function announceAmount(item) {
  announce(locale(...item.name) + " · " + amountText(item, run[item.id]));
}

function enableContinuousPour(button, item) {
  let delay;
  let stream;
  let held = false;
  let pointer;
  function stop() {
    clearTimeout(delay);
    clearInterval(stream);
    if (stopActivePour === stop) stopActivePour = undefined;
    if (held) {
      stage.classList.remove("continuous-pour");
      announceAmount(item);
    }
    pointer = undefined;
  }
  function tick() {
    const amount = Math.min(item.id === "rum" ? 4 : 2, Math.floor(limits.liquid - volume(run)));
    if (amount < 1) {
      stop();
      return;
    }
    addIngredient(item, amount);
    liquidMotion.disturb(.006);
    render();
  }
  button.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0 || button.disabled) return;
    held = false;
    pointer = event.pointerId;
    delay = setTimeout(() => {
      held = true;
      stopAnimation();
      history.push({ ...run });
      stage.classList.add("continuous-pour");
      stream = setInterval(tick, 110);
      tick();
    }, 285);
    stopActivePour = stop;
  });
  for (const eventName of ["pointerup", "pointercancel", "pointerleave"]) {
    button.addEventListener(eventName, (event) => {
      if (pointer === event.pointerId) stop();
    });
  }
  button.addEventListener("contextmenu", (event) => event.preventDefault());
  return () => held;
}

const rows = ingredients.map((item) => {
  const button = document.createElement("button");
  button.className = "ingredient plus";
  button.type = "button";
  button.innerHTML = '<span class="ingredient-name"><i class="swatch" aria-hidden="true"></i><span></span></span><span class="amount"></span><span class="pour-mark" aria-hidden="true">+</span>';
  button.querySelector(".swatch").style.setProperty("--swatch", item.swatch);
  const wasHeld = item.id === "sugar" ? () => false : enableContinuousPour(button, item);
  button.addEventListener("click", (event) => {
    if (event.detail && wasHeld()) return;
    const amount = item.id === "sugar" ? 1 : Math.min(item.increment, Math.floor(limits.liquid - volume(run)));
    if (!amount) return;
    act(() => addIngredient(item, amount), item.id === "sugar" ? "" : "adding-liquid");
    liquidMotion.disturb(item.id === "sugar" ? .005 : .032);
    announceAmount(item);
  });
  $("ingredients").append(button);
  return { item, name: button.querySelector(".ingredient-name span"), amount: button.querySelector(".amount"), button };
});

function optics(drink) {
  const liquid = Math.max(1, volume(drink));
  const citrus = drink.lime / liquid;
  const syrup = drink.syrup / liquid;
  const foam = Math.min(1, drink.shakes / 8) * Math.min(1, citrus * 4);
  return { hue: 48 + Math.min(1, citrus * 3) * 17 - syrup * 14,
    haze: Math.min(.92, citrus * 2.2 + syrup * .24 + foam * .24), foam };
}

function brewColor(drink) {
  const { hue, haze } = optics(drink);
  return `hsl(${hue} ${24 + haze * 27}% ${86 - haze * 17}%)`;
}

function renderStage() {
  const liquid = volume(run);
  const approximate = run.melt >= .5;
  const fill = run.served ? Math.min(.82, (liquid / 155) ** .66 * .86) : Math.min(.8, (liquid / 250) ** .85);
  liquidMotion.update({ fill, cup: run.served, ...optics(run) });
  stage.style.setProperty("--brew", brewColor(run));
  stage.classList.toggle("sugared", run.undissolved > .1 && !run.served);
  stage.classList.toggle("can-shake", !run.served && liquid > 0);
  stage.classList.toggle("glass", run.served);
  stage.classList.toggle("chilled", run.served && run.chilled);
  stage.classList.toggle("poured", run.served);
  iceCubes.forEach((cube, index) => { cube.hidden = run.served || index >= Math.ceil(run.ice); });

  $("vessel-name").textContent = run.served ? locale("COUPE", "鸡尾酒杯") : locale("MIXING GLASS", "调酒杯");
  $("readout").textContent = (approximate ? "≈ " : "") + Math.round(liquid) + " mL";
  let status = locale("Empty", "空杯");
  if (liquid || run.sugar) status = locale("On the bar", "调制中");
  if (run.ice) status = locale("On ice", "已加冰");
  if (run.shakes) status = locale("Shaken", "已摇和");
  else if (run.stirred) status = locale("Stirred", "已搅拌");
  if (run.served) status = run.chilled ? locale("Chilled coupe", "冰杯出杯") : locale("Served", "已出杯");
  $("stage-state").textContent = status;
}

function profile(drink) {
  const dissolvedSugar = drink.sugar - drink.undissolved + drink.syrup / 5;
  const sweetness = dissolvedSugar * 10 / Math.max(1, drink.lime);
  let balance = sweetness < .78 ? locale("Tart", "偏酸")
    : sweetness > 1.26 ? locale("Sweet", "偏甜") : locale("Balanced", "酸甜接近经典");
  if (!drink.lime) balance = dissolvedSugar > 0 ? locale("Sweet, no citrus", "有甜味，缺少酸度") : locale("No citrus or sweetness", "没有青柠酸味或甜味");
  const dilution = (drink.water + drink.melt) / volume(drink);
  return { sweetness, balance, dilution };
}

function renderResult() {
  const current = profile(run);
  const texture = run.undissolved > .1 ? locale("Sugar left in the shaker", "调酒杯里有未溶的糖")
    : run.shakes > 0 ? locale("Shaken", "已摇和") : run.stirred > 0 ? locale("Stirred", "已搅拌") : locale("Direct pour", "直接出杯");
  const temperature = run.cold > 55 ? locale("Well chilled", "充分降温") : run.cold > 20 ? locale("Lightly chilled", "略有降温") : locale("Little cooling", "降温较少");
  const scores = [
    [locale("Balance", "酸甜"), current.balance],
    [locale("Technique", "手法"), texture],
    [locale("Chill", "冷却"), temperature],
    [locale("Added water (sim.)", "加水与融冰（模拟）"), Math.round(current.dilution * 100) + "%"]
  ];
  $("scores").replaceChildren(...scores.map(([label, value]) => {
    const row = document.createElement("p");
    const name = document.createElement("span");
    const score = document.createElement("strong");
    row.className = "score";
    name.textContent = label;
    score.textContent = value;
    row.append(name, score);
    return row;
  }));
  $("result-note").textContent = ingredients.filter((item) => run[item.id])
    .map((item) => locale(...item.name) + " " + amountText(item, run[item.id])).join(" · ");
  const comparison = $("comparison");
  comparison.hidden = !previous;
  if (previous) {
    const last = profile(previous);
    const sweetnessChange = current.sweetness - last.sweetness;
    const sweetness = sweetnessChange > .08 ? locale("Sweeter", "更甜")
      : sweetnessChange < -.08 ? locale("Less sweet", "甜度更低") : locale("Similar sweetness", "甜度接近");
    const dilutionChange = current.dilution - last.dilution;
    const dilution = dilutionChange > .025 ? locale("more diluted", "稀释更多")
      : dilutionChange < -.025 ? locale("less diluted", "稀释更少") : locale("similar dilution", "稀释接近");
    comparison.style.setProperty("--previous", brewColor(previous));
    comparison.style.setProperty("--current", brewColor(run));
    $("previous-note").textContent = locale("Versus last glass", "相比上一杯") + " · " + sweetness + " · " + dilution;
  }
}

function render() {
  const liquid = volume(run);
  for (const { item, name, amount, button } of rows) {
    const label = locale(...item.name);
    const nextDose = item.id === "sugar" ? 1 : Math.max(0, Math.min(item.increment, Math.floor(limits.liquid - liquid)));
    const portion = amountText(item, nextDose);
    const measured = amountText(item, run[item.id]);
    name.textContent = label;
    amount.textContent = measured;
    button.setAttribute("aria-label", locale("Add " + portion + " " + label + " · " + measured + " so far", label + "，加入 " + portion + "，已加 " + measured));
    button.disabled = item.id === "sugar" ? run.sugar >= limits.sugar : nextDose === 0;
  }
  $("step-title").textContent = run.served ? locale("Your glass", "这一杯") : locale("Free pour", "自由调酒");
  $("actions").hidden = run.served;
  $("results").hidden = !run.served;
  $("undo").disabled = !history.length;
  $("reset").disabled = !liquid && !run.sugar && !run.ice && !run.chilled;
  $("ice").disabled = run.ice > limits.ice - 1;
  $("ice").textContent = run.ice > 0 ? locale("Ice", "加冰") + " · " + Math.ceil(run.ice) : locale("Add ice", "加冰");
  $("stir").disabled = !liquid;
  $("shake").disabled = !liquid;
  $("chill").setAttribute("aria-pressed", String(run.chilled));
  advance.textContent = run.served ? locale("New glass", "新开一杯")
    : run.ice > 0 ? locale("Strain & serve", "滤冰出杯") : locale("Serve", "出杯");
  advance.disabled = !liquid;
  $("remix").hidden = !run.served;

  let tip = locale("Tap to add a measure, or hold to pour.", "点按加一份，按住连续倒。");
  if (run.undissolved > .1 && liquid) tip = locale("Sugar grains are still visible. Stir or shake to dissolve them.", "杯底还有糖粒，可以搅拌或摇和让它溶解。");
  else if (run.ice > 0 && liquid) tip = locale("Drag the glass sideways to shake. Ice chills and dilutes.", "左右拖动调酒杯也能摇和。冰会降温，也会稀释酒液。");
  $("tip").textContent = tip;
  if (run.served) renderResult();
  renderStage();
}

function agitate(method, direction = 1) {
  if (run.served || !volume(run)) return;
  const shake = method === "shake";
  act(() => {
    if (shake) run.shakes++;
    else run.stirred++;
    const melt = Math.min(run.ice * 9, (shake ? 4.2 : 2.1) * (1 - run.cold / 115));
    run.melt += melt;
    run.ice -= melt / 9;
    run.cold = Math.min(100, run.cold + melt * 4.1);
    run.undissolved = Math.max(0, run.undissolved - (run.cold > 30 ? .6 : shake ? 1.4 : 1));
  }, shake ? "shaking" : "stirring");
  liquidMotion.disturb((shake ? .081 : .035) * direction);
  announce(locale(shake ? "Shaken" : "Stirred", shake ? "摇和一次" : "搅拌一次"));
}

instrument.addEventListener("pointerdown", (event) => {
  if (!stage.classList.contains("can-shake") || !event.isPrimary || event.button !== 0) return;
  gestureStart = event.clientX;
  instrument.setPointerCapture(event.pointerId);
});
instrument.addEventListener("pointermove", (event) => {
  if (!event.isPrimary || gestureStart === undefined || Math.abs(event.clientX - gestureStart) < 38) return;
  const direction = Math.sign(event.clientX - gestureStart);
  gestureStart = event.clientX;
  agitate("shake", direction);
});
for (const eventName of ["pointerup", "pointercancel", "lostpointercapture"]) {
  instrument.addEventListener(eventName, () => { gestureStart = undefined; });
}

$("ice").addEventListener("click", () => {
  act(() => { run.ice++; }, "adding-ice");
  announce(locale("Ice added", "加了一块冰"));
});
$("stir").addEventListener("click", () => agitate("stir"));
$("shake").addEventListener("click", () => agitate("shake"));
$("chill").addEventListener("click", () => act(() => { run.chilled = !run.chilled; }));
$("undo").addEventListener("click", () => {
  stopActivePour?.();
  if (!history.length) return;
  run = history.pop();
  stopAnimation();
  render();
  announce(locale("Last action undone", "已撤销上次操作"));
});

function reset(reuse = false) {
  stopActivePour?.();
  const last = run;
  if (run.served) previous = run;
  run = newRun();
  if (reuse) {
    for (const { id } of ingredients) run[id] = last[id];
    run.undissolved = run.sugar;
  }
  if (last.served) history = [];
  else history.push(last);
  gestureStart = undefined;
  stopAnimation();
  render();
  $("step-title").focus({ preventScroll: true });
}

advance.addEventListener("click", () => {
  if (run.served) reset();
  else {
    act(() => { run.served = true; });
    liquidMotion.disturb(.044);
    $("step-title").focus({ preventScroll: true });
  }
});
$("reset").addEventListener("click", () => reset());
$("remix").addEventListener("click", () => reset(true));
document.addEventListener("localechange", render);
render();
