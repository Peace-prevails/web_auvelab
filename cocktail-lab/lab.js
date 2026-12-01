const $ = (id) => document.getElementById(id);
const ingredients = [
  { id: "rum", name: ["White rum", "白朗姆"], increment: 15, max: 105, color: "#ece4bb" },
  { id: "lime", name: ["Lime juice", "青柠汁"], increment: 5, max: 45, color: "#b6cb48" },
  { id: "sugar", name: ["Fine sugar", "细砂糖"], increment: 1, max: 6, color: "#fbf7e9" }
];
const steps = [...document.querySelectorAll(".steps li")];
const stage = $("stage");
const toolArea = $("tool-area");
const advance = $("advance");
const shakeLimit = 8;
let run = newRun();
let previous = null;
let animationTimer;
let gestureStart;

function newRun() {
  return { step: 0, rum: 0, lime: 0, sugar: 0, dissolved: false, ice: false, shakes: 0, chilled: false };
}

const ingredientRows = ingredients.map((item) => {
  const row = document.createElement("div");
  row.className = "ingredient";
  row.innerHTML = '<span class="ingredient-name"><i class="swatch" aria-hidden="true"></i><span></span></span><span class="amount"></span><div class="adjust"><button type="button">−</button><button class="plus" type="button">+</button></div>';
  row.querySelector(".swatch").style.setProperty("--swatch", item.color);
  const [minus, plus] = row.querySelectorAll("button");
  for (const [button, change] of [[minus, -item.increment], [plus, item.increment]]) {
    button.addEventListener("click", () => {
      run[item.id] += change;
      render();
      if (button.disabled) (change > 0 ? minus : plus).focus();
      announce(locale(...item.name) + " · " + formatAmount(item));
    });
  }
  $("ingredients").append(row);
  return { item, name: row.querySelector(".ingredient-name span"), amount: row.querySelector(".amount"), minus, plus };
});

const tool = document.createElement("button");
tool.className = "tool";
tool.type = "button";
const meter = document.createElement("div");
meter.className = "meter";
meter.setAttribute("aria-hidden", "true");
const meterFill = document.createElement("span");
meter.append(meterFill);
const toolCaption = document.createElement("p");
toolCaption.className = "tool-caption";
toolArea.append(tool, meter, toolCaption);

function formatAmount(item) {
  const unit = item.id === "sugar" ? locale(run.sugar === 1 ? "barspoon" : "barspoons", "吧勺") : "mL";
  return run[item.id] + " " + unit;
}

function announce(message) {
  $("announcement").textContent = message;
}

function animate(className) {
  clearTimeout(animationTimer);
  stage.classList.remove("stirring", "shaking");
  void stage.offsetWidth;
  stage.classList.add(className);
  animationTimer = setTimeout(() => stage.classList.remove(className), 550);
}

function brewColor(drink) {
  const limeShare = drink.lime / Math.max(1, drink.rum + drink.lime);
  const hue = 47 + limeShare * 48;
  const saturation = drink.lime ? 53 + limeShare * 22 - drink.shakes * 2.1 : 35;
  const lightness = drink.lime ? 64 + drink.shakes * 2.3 - limeShare * 10 : 83;
  return `hsl(${hue} ${saturation}% ${lightness}%)`;
}

function renderStage() {
  const glass = run.step >= 3;
  const poured = run.step === 4;
  const volume = run.rum + run.lime;
  const dilution = 0.25 * (1 - Math.exp(-run.shakes / 3.4));
  const displayedVolume = Math.round(volume * (1 + dilution));
  const fill = glass && !poured ? 0 : Math.min(glass ? 90 : 83, displayedVolume * (glass ? .79 : .52));
  stage.style.setProperty("--fill", fill + "%");
  stage.style.setProperty("--brew", brewColor(run));
  stage.classList.toggle("empty", !volume);
  stage.classList.toggle("sugared", run.sugar > 0 && !run.dissolved);
  stage.classList.toggle("iced", run.ice && !glass);
  stage.classList.toggle("closed", run.shakes > 0 && !glass);
  stage.classList.toggle("can-shake", run.step === 2 && run.ice && run.shakes < shakeLimit);
  stage.classList.toggle("glass", glass);
  stage.classList.toggle("chilled", run.chilled);
  stage.classList.toggle("poured", poured);
  $("vessel-name").textContent = glass ? locale("COUPE", "鸡尾酒杯") : locale("SHAKER", "摇酒壶");
  $("readout").textContent = glass && !poured ? "0 mL" : (run.shakes ? "≈ " : "") + displayedVolume + " mL";

  let status = locale("EMPTY", "空壶");
  if (volume || run.sugar) status = locale("MIXING", "混合中");
  if (run.dissolved) status = locale("SUGAR DISSOLVED", "糖已溶解");
  if (run.ice) status = locale("ON ICE", "已加冰");
  if (run.shakes) status = locale("IN THE SHAKER", "正在摇和");
  if (glass) status = run.chilled ? locale("CHILLED GLASS", "已冰杯") : locale("EMPTY GLASS", "空杯");
  if (poured) status = locale("SERVED", "已出杯");
  $("stage-state").textContent = status;
}

function profile(drink) {
  const relativeSweetness = drink.sugar * 10 / drink.lime;
  const relativeStrength = drink.rum / drink.lime;
  const balance = relativeSweetness < .78 ? locale("Tart", "偏酸")
    : relativeSweetness > 1.26 ? locale("Sweet", "偏甜") : locale("Near classic", "接近经典");
  const base = relativeStrength > 3.6 ? locale("Rum-forward", "朗姆更突出")
    : relativeStrength < 2.5 ? locale("Lime-forward", "青柠更突出") : locale("Near classic", "接近经典");
  const shake = drink.shakes < 5 ? locale("Lighter chill & dilution", "降温与稀释较少")
    : locale("More chill & dilution", "降温与稀释较多");
  return { relativeSweetness, balance, base, shake };
}

function renderResult() {
  const current = profile(run);
  $("scores").replaceChildren();
  for (const [label, value] of [
    [locale("Sweet–sour balance", "酸甜平衡"), current.balance],
    [locale("Rum to lime", "朗姆与青柠"), current.base],
    [locale("Shake", "摇和"), current.shake]
  ]) {
    const row = document.createElement("p");
    const name = document.createElement("span");
    const score = document.createElement("strong");
    row.className = "score";
    name.textContent = label;
    score.textContent = value;
    row.append(name, score);
    $("scores").append(row);
  }
  $("result-note").textContent = ingredients.map((item) => formatAmount(item)).join(" · ");
  const comparison = $("comparison");
  comparison.hidden = !previous;
  if (previous) {
    const last = profile(previous);
    const difference = current.relativeSweetness - last.relativeSweetness;
    const comparisonText = difference > .06 ? locale("Sweeter than last round", "比上一杯更甜")
      : difference < -.06 ? locale("Tarter than last round", "比上一杯更酸")
      : locale("Similar sweet–sour balance", "酸甜与上一杯接近");
    const shakeText = run.shakes > previous.shakes ? locale("more shaking", "摇得更久")
      : run.shakes < previous.shakes ? locale("less shaking", "摇得更短")
      : locale("same shake", "摇和程度相同");
    comparison.style.setProperty("--previous", brewColor(previous));
    comparison.style.setProperty("--current", brewColor(run));
    $("previous-note").textContent = comparisonText + " · " + shakeText;
  }
}

function render() {
  const { step, dissolved, ice, shakes, chilled } = run;
  for (const [index, element] of steps.entries()) {
    if (step === index) element.setAttribute("aria-current", "step");
    else element.removeAttribute("aria-current");
    element.classList.toggle("done", index < step);
  }
  for (const { item, name, amount, minus, plus } of ingredientRows) {
    const label = locale(...item.name);
    const englishUnit = item.id === "sugar" ? " barspoon of " : " milliliters of ";
    name.textContent = label;
    amount.textContent = formatAmount(item);
    minus.setAttribute("aria-label", locale("Remove " + item.increment + englishUnit + label, "减少" + label + " " + item.increment + " " + (item.id === "sugar" ? "吧勺" : "mL")));
    plus.setAttribute("aria-label", locale("Add " + item.increment + englishUnit + label, "加入" + label + " " + item.increment + " " + (item.id === "sugar" ? "吧勺" : "mL")));
    minus.disabled = run[item.id] === 0;
    plus.disabled = run[item.id] === item.max;
  }

  const titles = [
    ["Add your ingredients", "倒入原料"],
    ["Dissolve the sugar", "搅拌化糖"],
    ["Shake it cold", "加冰摇和"],
    ["Serve it up", "滤出鸡尾酒"],
    ["Your Daiquiri", "你的 Daiquiri"]
  ];
  $("step-title").textContent = locale(...titles[step]);
  $("ingredients").hidden = step !== 0;
  $("actions").hidden = step === 4;
  $("results").hidden = step !== 4;
  toolArea.hidden = step === 0;
  $("tip").hidden = step === 4;
  $("reset").hidden = step === 0 && !ingredients.some((item) => run[item.id]);
  tool.disabled = false;
  toolCaption.hidden = !(step === 2 && ice);
  meter.hidden = toolCaption.hidden;
  meterFill.style.width = (shakes / shakeLimit * 100) + "%";

  if (step === 0) {
    advance.textContent = locale("Ready to stir", "开始搅拌");
    advance.disabled = !ingredients.every((item) => run[item.id] > 0);
    $("tip").textContent = locale("Pour a little of each. Try more lime for a sharper drink.", "三种都加一点。想让这杯更酸，可以多加些青柠。");
  } else if (step === 1) {
    tool.textContent = dissolved ? locale("Sugar dissolved", "糖已溶解") : locale("Stir", "搅拌");
    tool.disabled = dissolved;
    advance.textContent = locale("Move to ice", "准备加冰");
    advance.disabled = !dissolved;
    $("tip").textContent = locale("Dissolve the grains before you chill the mix.", "趁酒液还没降温，先把糖粒搅溶。");
  } else if (step === 2) {
    tool.textContent = ice ? locale("Shake", "摇一下") : locale("Add ice", "加冰");
    tool.disabled = shakes >= shakeLimit;
    toolCaption.textContent = locale("Shake progress", "摇和进度") + " · " + shakes + " / " + shakeLimit;
    advance.textContent = locale("Set down the shaker", "放下摇酒壶");
    advance.disabled = !shakes;
    $("tip").textContent = locale("Swipe the shaker or tap Shake. Ice chills and dilutes the drink.", "左右滑动摇酒壶，或点「摇一下」。冰会降温，也会稀释酒液。");
  } else if (step === 3) {
    tool.textContent = chilled ? locale("Glass chilled", "已冰杯") : locale("Chill the coupe", "冰镇酒杯");
    tool.disabled = chilled;
    advance.textContent = locale("Strain into the coupe", "滤入酒杯");
    advance.disabled = !chilled;
    $("tip").textContent = locale("A chilled glass helps keep it cold. The strainer holds back the ice.", "冰杯能延缓回温，滤冰器会把冰留在壶里。");
  } else {
    advance.textContent = locale("Mix another", "再调一杯");
    advance.disabled = false;
    renderResult();
  }
  renderStage();
}

const instrument = stage.querySelector(".instrument");
instrument.addEventListener("pointerdown", (event) => {
  if (!stage.classList.contains("can-shake") || !event.isPrimary || event.button !== 0) return;
  gestureStart = event.clientX;
  instrument.setPointerCapture(event.pointerId);
});
instrument.addEventListener("pointermove", (event) => {
  if (!event.isPrimary || gestureStart === undefined || Math.abs(event.clientX - gestureStart) < 36) return;
  gestureStart = event.clientX;
  if (stage.classList.contains("can-shake")) shake();
});
for (const eventName of ["pointerup", "pointercancel", "lostpointercapture"]) {
  instrument.addEventListener(eventName, () => { gestureStart = undefined; });
}

function shake() {
  run.shakes++;
  animate("shaking");
  render();
  announce(locale("Shake", "摇和") + " · " + run.shakes + " / " + shakeLimit);
}

tool.addEventListener("click", () => {
  if (run.step === 1) {
    run.dissolved = true;
    animate("stirring");
    announce(locale("Sugar dissolved", "糖已溶解"));
  } else if (run.step === 2) {
    if (run.ice) {
      shake();
      if (tool.disabled) advance.focus();
      return;
    } else {
      run.ice = true;
      announce(locale("Ice added", "已加冰"));
    }
  } else if (run.step === 3) {
    run.chilled = true;
    announce(locale("Glass chilled", "已冰杯"));
  }
  render();
  if (tool.disabled) advance.focus();
});

function reset() {
  if (run.step === 4) previous = run;
  run = newRun();
  gestureStart = undefined;
  clearTimeout(animationTimer);
  stage.classList.remove("stirring", "shaking");
  render();
  $("step-title").focus({ preventScroll: true });
}

advance.addEventListener("click", () => {
  if (run.step === 4) {
    reset();
    return;
  }
  run.step++;
  render();
  $("step-title").focus({ preventScroll: true });
});

$("reset").addEventListener("click", reset);

document.addEventListener("localechange", render);
render();
