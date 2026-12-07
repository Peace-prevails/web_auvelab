const charmTraits = {
  athena: { column: 0, form: "arched", name: ["The Watchful Light", "明察之光"], note: ["A steady eye for what matters.", "看清复杂之中真正重要的事。"] },
  artemis: { column: 3, form: "oval", name: ["The Quiet Path", "静行之印"], note: ["A clear heart and a path of your own.", "按自己的步调，走认定的路。"] },
  hermes: { column: 2, form: "open", name: ["The Open Current", "游风之印"], note: ["An open edge for the unexpected.", "给意料之外的事，留一道入口。"] },
  hestia: { column: 1, form: "oval", name: ["The Held Flame", "守火之印"], note: ["A place for warmth to return to.", "给温暖留一个可以归来的地方。"] }
};

const charmMarks = ["dot", "double-dot", "stroke", "ring"];
const charmSpacing = [36, 41, 47, 52];
const charmFrames = ["slender", "soft", "broad", "deep"];

function charmParts(key, answers) {
  const trait = charmTraits[key];
  const [mark, head, frame, spacing, foot] = Array.from(
    { length: 5 }, (_, index) => (charmTraits[answers[index]] ?? trait).column
  );
  const symmetric = trait.form !== "open";
  const twinHead = symmetric && head === 2;
  const twinFoot = symmetric && foot === 2;
  const side = charmMarks[mark];
  return {
    trait, twinHead, twinFoot, frame: charmFrames[frame], spacing: charmSpacing[spacing],
    images: {
      top: `top-${twinHead ? 3 : head}`, center: `heart-${trait.column}`,
      bottom: `foot-${twinFoot ? 1 : foot}`, "side-left": side,
      "side-right": symmetric ? side : charmMarks[(mark + 1) % charmMarks.length]
    }
  };
}

function renderCharm(key, answers) {
  const { trait, images, twinHead, twinFoot, frame, spacing } = charmParts(key, answers);
  const plate = document.getElementById("amulet-plate");
  plate.dataset.form = trait.form;
  plate.dataset.frame = frame;
  plate.classList.toggle("twin-head", twinHead);
  plate.classList.toggle("twin-foot", twinFoot);
  plate.style.setProperty("--mark-height", `${spacing}%`);
  for (const [slot, file] of Object.entries(images)) {
    const image = plate.querySelector(`.amulet-${slot}`);
    const src = `/assets/amulets/${file}.png`;
    if (image.getAttribute("src") !== src) image.src = src;
  }
  document.getElementById("amulet-name").textContent = locale(...trait.name);
  document.getElementById("amulet-note").textContent = locale(...trait.note);
}
