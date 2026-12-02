const charmTraits = {
  athena: { column: 0, form: "arched", name: ["The Watchful Light", "明察之光"], note: ["A steady eye for what matters.", "看清复杂之中真正重要的事。"] },
  artemis: { column: 3, form: "oval", name: ["The Quiet Path", "静行之印"], note: ["A clear heart and a path of your own.", "按自己的步调，走认定的路。"] },
  hermes: { column: 2, form: "open", name: ["The Open Current", "游风之印"], note: ["An open edge for the unexpected.", "给意料之外的事，留一道入口。"] },
  hestia: { column: 1, form: "oval", name: ["The Held Flame", "守火之印"], note: ["A place for warmth to return to.", "给温暖留一个可以归来的地方。"] }
};

function charmParts(key, answers) {
  const trait = charmTraits[key];
  let upper = charmTraits[answers[1] ?? key].column;
  if (trait.form !== "open" && upper === 2) upper = 3;
  let lower = charmTraits[answers[4] ?? key].column;
  if (trait.form !== "open" && lower === 2) lower = 1;
  if (trait.form === "open") lower = 2;
  const side = answers[0] === answers[3] ? "double-dot" : "dot";
  return { trait, images: {
    top: `top-${upper}`, center: `heart-${trait.column}`, bottom: `foot-${lower}`,
    "side-left": side, "side-right": trait.form === "open" ? "stroke" : side
  }};
}

function renderCharm(key, answers) {
  const { trait, images } = charmParts(key, answers);
  const plate = document.getElementById("amulet-plate");
  plate.dataset.form = trait.form;
  for (const [slot, file] of Object.entries(images)) {
    const image = plate.querySelector(`.amulet-${slot}`);
    const src = `assets/amulets/${file}.png`;
    if (image.getAttribute("src") !== src) image.src = src;
  }
  document.getElementById("amulet-name").textContent = locale(...trait.name);
  document.getElementById("amulet-note").textContent = locale(...trait.note);
}
