const characters = {
  athena: {
    name: "雅典娜",
    english: "Athena",
    role: "智慧与技艺女神",
    trait: "判断力",
    alt: "雅典娜戴着青铜头盔，身旁栖着一只猫头鹰",
    myth: "雅典娜是智慧、技艺与谋略的女神。据《书库》记载，她与波塞冬争夺阿提卡的守护权时，种下了一棵橄榄树。雅典最终以她命名。",
    reason: "你常把看清局势当作行动的起点。遇到难题时，你愿意花力气梳理线索，再做一个经得起检验的决定。",
    source: "伪阿波罗多洛斯《书库》3.14.1",
    sourceUrl: "https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0548.tlg001.perseus-eng2/section%3A3.14.1/"
  },
  artemis: {
    name: "阿尔忒弥斯",
    english: "Artemis",
    role: "狩猎与荒野女神",
    trait: "自主",
    alt: "阿尔忒弥斯披着深绿斗篷，林间有一只鹿",
    myth: "阿尔忒弥斯是狩猎与荒野的女神，也是阿波罗的姐妹。《荷马颂歌》描绘她持金弓穿过风掠过的山脊和林地。一天的狩猎结束后，她回到德尔斐，带领众人起舞。",
    reason: "你在意能否按自己的判断生活。外界越急着给出答案，你越愿意留一点距离，看看什么才值得答应。",
    source: "《荷马颂歌》第 27 首",
    sourceUrl: "https://adfonteslibrary.org/work-homeric-hymns"
  },
  hermes: {
    name: "赫尔墨斯",
    english: "Hermes",
    role: "旅人与信使之神",
    trait: "探索",
    alt: "赫尔墨斯戴着有翼旅帽，远处是暮色中的海岸",
    myth: "赫尔墨斯是诸神的信使，也是旅人与道路的守护神。《荷马颂歌》中，他初生便用龟壳做成里拉琴，后来把琴交给阿波罗，两位神明由此和解。",
    reason: "陌生的线索常能勾起你的兴趣。你愿意先试一步，看看能否接通原本分开的人、想法或机会。",
    source: "《荷马颂歌》第 4 首",
    sourceUrl: "https://adfonteslibrary.org/work-homeric-hymns"
  },
  hestia: {
    name: "赫斯提亚",
    english: "Hestia",
    role: "炉火与家宅女神",
    trait: "照料",
    alt: "赫斯提亚披着亚麻头巾，在炉火边静坐",
    myth: "赫斯提亚守护家宅的炉火。古希腊人也在城邦的公共炉火中纪念她。《荷马颂歌》写到，人们在宴饮的开始和结束时，都向她献上一杯酒。",
    reason: "你会留意谁在独自承担，以及什么承诺需要有人继续守着。对你来说，可靠是要靠日常行动积累的。",
    source: "《荷马颂歌》第 29 首",
    sourceUrl: "https://adfonteslibrary.org/work-homeric-hymns"
  }
};

const questions = [
  {
    theme: "理想",
    title: "什么样的普通日子，会让你觉得过得很好？",
    description: "想一想，忙完一天之后，哪件事最容易让你觉得值得。",
    options: [
      ["athena", "终于把一件困扰很久的事想明白"],
      ["hestia", "给重要的人留出时间，好好相处"],
      ["hermes", "遇到新鲜的事，打破原有的惯性"],
      ["artemis", "保留一段能完全按自己节奏度过的时间"]
    ]
  },
  {
    theme: "愿景",
    title: "想象三年后回看现在，你希望自己做成了什么？",
    description: "生活不必彻底改变。以下哪一种进展最让你期待？",
    options: [
      ["artemis", "让自己的时间与选择更由自己做主"],
      ["hermes", "走进原本陌生的领域，打开新的可能"],
      ["athena", "练成一项本领，能用它解决真正的问题"],
      ["hestia", "和重要的人建立一段经得起变化的关系"]
    ]
  },
  {
    theme: "使命",
    title: "当身边的人遇到难处，你最愿意承担什么？",
    description: "从你愿意认真做下去的事里，选出一件。",
    options: [
      ["hermes", "把他们和可能帮得上忙的人联系起来"],
      ["athena", "一起把事情理清，找出可行的下一步"],
      ["hestia", "先把眼前的事接过来，让对方有机会喘口气"],
      ["artemis", "在有压力的时候，支持他们为自己做决定"]
    ]
  },
  {
    theme: "取舍",
    title: "计划突然被打乱，你通常会先做什么？",
    description: "回想一次真实的变化，选最接近你第一反应的做法。",
    options: [
      ["hestia", "先和受影响的人对齐，看看哪些承诺仍能兑现"],
      ["artemis", "停一停，弄清哪些改变是自己愿意接受的"],
      ["athena", "重新梳理限制，判断什么必须先处理"],
      ["hermes", "试一条小路，看看变化有没有带来新的机会"]
    ]
  },
  {
    theme: "长期动力",
    title: "当一件事很久没有回报，什么会让你继续？",
    description: "选出即使很少被别人看见，你也愿意认真对待的理由。",
    options: [
      ["artemis", "这是我认真做过的选择，至今仍认同它"],
      ["hestia", "有人能因为这份持续的投入，过得踏实一点"],
      ["hermes", "我还能从它身上学到没预料到的东西"],
      ["athena", "我看得到问题在一点点变清楚，事情也在变好"]
    ]
  }
];

const byId = (id) => document.getElementById(id);
const characterEntries = Object.entries(characters);
const views = ["home", "quiz", "result"];
const letters = ["A", "B", "C", "D"];
const choices = [];
let step = 0;
let activeView = "home";
let galleryOpener;

function portrait(key) {
  return `assets/${key}.webp`;
}

function showView(view, heading) {
  for (const id of views) byId(id).hidden = id !== view;
  activeView = view;
  window.scrollTo(0, 0);
  heading.focus({ preventScroll: true });
}

function startQuiz() {
  choices.length = 0;
  step = 0;
  renderQuestion();
}

function renderQuestion() {
  const question = questions[step];
  const last = step === questions.length - 1;
  const heading = byId("question-title");
  heading.textContent = question.title;
  heading.setAttribute("aria-label", `第 ${step + 1} 题，共 ${questions.length} 题。 ${question.title}`);
  byId("question-theme").textContent = question.theme;
  byId("question-description").textContent = question.description;
  byId("question-count").textContent = `0${step + 1} / 0${questions.length}`;
  byId("back").textContent = step === 0 ? "返回首页" : "上一题";
  byId("next").firstChild.textContent = last ? "揭晓角色 " : "下一题 ";
  byId("next").disabled = choices[step] === undefined;

  byId("progress-segments").replaceChildren(...questions.map((_, index) => {
    const segment = document.createElement("span");
    if (index <= step) segment.classList.add("is-filled");
    if (index === step) segment.classList.add("is-current");
    return segment;
  }));

  byId("options").replaceChildren(...question.options.map(([key, label], index) => {
    const option = document.createElement("label");
    option.className = "option";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = key;
    radio.checked = choices[step] === key;

    const letter = document.createElement("span");
    letter.className = "option-letter";
    letter.setAttribute("aria-hidden", "true");
    letter.textContent = letters[index];

    const copy = document.createElement("span");
    copy.textContent = label;

    const marker = document.createElement("span");
    marker.className = "option-marker";
    marker.setAttribute("aria-hidden", "true");

    option.append(radio, letter, copy, marker);
    return option;
  }));

  showView("quiz", heading);
}

function matchCharacter(answers) {
  const totals = Object.fromEntries(characterEntries.map(([key]) => [key, 0]));
  for (const answer of answers) totals[answer] += 1;
  const bestScore = Math.max(...Object.values(totals));

  // Resolve ties by long-term motivation, then mission, vision, ideals and trade-offs.
  const priority = [4, 2, 1, 0, 3];
  return priority.map((index) => answers[index]).find((key) => totals[key] === bestScore);
}

function showResult() {
  const key = matchCharacter(choices);
  const character = characters[key];
  const image = byId("result-image");
  const heading = byId("result-title");
  image.alt = character.alt;
  image.src = portrait(key);
  heading.textContent = character.name;
  byId("result-caption").textContent = character.english;
  byId("result-caption-zh").textContent = character.role;
  byId("result-role").textContent = character.trait;
  byId("result-myth").textContent = character.myth;
  byId("result-reason").textContent = character.reason;
  const signalIndex = choices.lastIndexOf(key);
  const signal = questions[signalIndex];
  const answer = signal.options.find(([optionKey]) => optionKey === key)[1];
  byId("result-answer").textContent = `你在「${signal.theme}」一题中选了「${answer}」。`;
  showView("result", heading);
}

const gallery = byId("gallery");
const galleryGrid = byId("gallery-grid");
const galleryDetail = byId("gallery-detail");

function renderGallery(key) {
  galleryGrid.hidden = Boolean(key);
  galleryDetail.hidden = !key;
  if (!key) {
    byId("gallery-title").focus();
    return;
  }

  const character = characters[key];
  const image = byId("detail-image");
  image.alt = character.alt;
  image.src = portrait(key);
  byId("detail-english").textContent = character.english;
  byId("detail-title").textContent = character.name;
  byId("detail-role").textContent = character.role;
  byId("detail-myth").textContent = character.myth;
  const link = document.createElement("a");
  link.href = character.sourceUrl;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = character.source;
  byId("detail-source").replaceChildren("神话出处　", link);
  byId("detail-title").focus();
}

function openGallery(event, key) {
  galleryOpener = event.currentTarget;
  gallery.showModal();
  renderGallery(key);
}

for (const [key, character] of characterEntries) {
  const link = document.createElement("button");
  link.type = "button";
  const name = document.createElement("span");
  name.textContent = character.name;
  const english = document.createElement("span");
  english.lang = "en";
  english.textContent = character.english;
  link.append(name, english);
  link.addEventListener("click", (event) => openGallery(event, key));
  byId("collection-links").append(link);

  const card = document.createElement("button");
  card.className = "gallery-card";
  card.type = "button";
  const artwork = document.createElement("img");
  artwork.src = portrait(key);
  artwork.alt = "";
  artwork.loading = "lazy";
  artwork.width = 800;
  artwork.height = 1000;
  card.append(artwork, name.cloneNode(true), english.cloneNode(true));
  card.addEventListener("click", () => renderGallery(key));
  galleryGrid.append(card);
}

document.querySelectorAll("[data-gallery]").forEach((button) => {
  button.addEventListener("click", openGallery);
});
document.querySelector(".wordmark").addEventListener("click", (event) => {
  event.preventDefault();
  if (activeView !== "home") showView("home", byId("home-title"));
});
byId("gallery-close").addEventListener("click", () => gallery.close());
byId("all-characters").addEventListener("click", () => renderGallery());
gallery.addEventListener("click", (event) => {
  if (event.target === gallery) gallery.close();
});
gallery.addEventListener("close", () => galleryOpener?.focus());

byId("start").addEventListener("click", startQuiz);
byId("restart").addEventListener("click", startQuiz);
byId("back").addEventListener("click", () => {
  if (step === 0) {
    showView("home", byId("home-title"));
    return;
  }
  step -= 1;
  renderQuestion();
});
byId("quiz-form").addEventListener("change", (event) => {
  if (event.target.name !== "answer") return;
  choices[step] = event.target.value;
  byId("next").disabled = false;
});
byId("quiz-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (choices[step] === undefined) return;
  if (step === questions.length - 1) {
    showResult();
    return;
  }
  step += 1;
  renderQuestion();
});
