const characters = {
  athena: {
    name: ["Athena", "雅典娜"],
    role: ["Goddess of wisdom and craft", "智慧与技艺女神"],
    alt: ["Athena in a bronze helmet, with an owl beside her", "雅典娜戴着青铜头盔，身旁栖着一只猫头鹰"],
    myth: [
      "When Poseidon and Athena laid claim to Attica, Athena planted an olive tree. The city took her name. In that old contest, the goddess of wisdom left behind something that could be tended.",
      "波塞冬与雅典娜争夺阿提卡时，雅典娜种下了一棵橄榄树。雅典从此以她为名。这场古老的争执过去之后，智慧女神留下的东西，仍需要人年年照料。"
    ],
    reason: [
      "You stay with a difficult thing long enough to see how it fits together. Once you see what matters, you know where to put your hands.",
      "难事在你手里，往往会多留一会儿。等那些缠在一起的线慢慢松开，你就知道该从哪里着手。"
    ],
    source: ["Apollodorus, Library 3.14.1", "伪阿波罗多洛斯《书库》3.14.1"],
    sourceUrl: "https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0548.tlg001.perseus-eng2/section%3A3.14.1/"
  },
  artemis: {
    name: ["Artemis", "阿尔忒弥斯"],
    role: ["Goddess of the hunt and wilderness", "狩猎与荒野女神"],
    alt: ["Artemis in a green cloak, with a deer in the woods", "阿尔忒弥斯披着深绿斗篷，林间有一只鹿"],
    myth: [
      "The hymn follows Artemis over windy ridges, her bow in hand. At the end of the hunt, Apollo’s sister sets aside her bow at Delphi and leads the dancing.",
      "颂歌循着阿尔忒弥斯的足迹，走过风吹不息的山脊。狩猎结束后，这位阿波罗的姐妹回到德尔斐，放下弓箭，领着众人起舞。"
    ],
    reason: [
      "You need some room to hear what you actually think. When the people around you hurry toward an answer, you can afford a little silence.",
      "你愿意给自己留一点空地，好听清心里在想什么。旁人急着要一个答复时，你能让沉默再多待片刻。"
    ],
    source: ["Homeric Hymn 27", "《荷马颂歌》第 27 首"],
    sourceUrl: "https://adfonteslibrary.org/work-homeric-hymns"
  },
  hermes: {
    name: ["Hermes", "赫尔墨斯"],
    role: ["God of travelers and messengers", "旅人与信使之神"],
    alt: ["Hermes in a winged hat, with a darkening coast behind him", "赫尔墨斯戴着有翼旅帽，身后是渐暗的海岸"],
    myth: [
      "On the day he was born, Hermes made a lyre from a tortoise shell. He later gave it to Apollo, and an argument over stolen cattle ended in friendship. A fitting beginning for the god of roads and crossroads.",
      "赫尔墨斯出生那天，便拿龟壳做了一把里拉琴。后来他把琴交给阿波罗，一场因失窃牛群而起的争执就此收场，两位神明成了朋友。道路与岔路口，从来是他熟悉的地方。"
    ],
    reason: [
      "You are willing to follow an unfamiliar thread a little farther than most. Sometimes it leads to a person or possibility nobody thought to look for.",
      "一条陌生的线索，你总愿意多追几步。偶尔，它会把你带到一个谁也没想过去找的人面前，或是一条尚未被留意的路上。"
    ],
    source: ["Homeric Hymn 4", "《荷马颂歌》第 4 首"],
    sourceUrl: "https://adfonteslibrary.org/work-homeric-hymns"
  },
  hestia: {
    name: ["Hestia", "赫斯提亚"],
    role: ["Goddess of hearth and home", "炉火与家宅女神"],
    alt: ["Hestia in a linen veil, sitting beside a fire", "赫斯提亚披着亚麻头巾，在炉火旁静坐"],
    myth: [
      "Hestia kept the fire at the center of the home. The old hymn gives her the first and last libations at a gathering. She is there as people draw close and after they have gone.",
      "赫斯提亚守着家中的炉火。旧日颂歌里，一席宴饮的第一杯与最后一杯都要献给她。人们围坐时她在，席散之后她也在。"
    ],
    reason: [
      "You notice who has been carrying too much, and which small promises are easy to forget. People can settle a little when you are there.",
      "你留意谁已经独自撑了太久，也记得那些容易被忘掉的小小约定。你在的时候，人便能稍稍安心。"
    ],
    source: ["Homeric Hymn 29", "《荷马颂歌》第 29 首"],
    sourceUrl: "https://adfonteslibrary.org/work-homeric-hymns"
  }
};

const questions = [
  {
    title: ["When the day is done, what makes you glad it was yours?", "一天将尽，什么会让你觉得今天过得好？"],
    options: [
      ["athena", "Something that had puzzled me finally made sense.", "一件想了很久的事，终于有了眉目。"],
      ["hestia", "I had time to sit with someone I care about.", "和在意的人好好坐了一会儿。"],
      ["hermes", "Something unexpected broke up the old routine.", "一件意料之外的小事，让今天和昨天有了不同。"],
      ["artemis", "Part of the day went entirely at my own pace.", "有一段时间，完全按自己的节奏度过。"]
    ]
  },
  {
    title: ["Three years from now, what do you hope has taken root?", "三年后，你希望生活有什么不同？"],
    options: [
      ["artemis", "More say over what I do with my time.", "自己的时间，更多由自己作主。"],
      ["hermes", "A life that has made room for something once unfamiliar.", "走进一个原先陌生的领域，在那里找到自己的位置。"],
      ["athena", "A craft I can put to use when something needs mending.", "练成一门本领，遇到真问题时能用得上。"],
      ["hestia", "A bond that holds even as our lives change.", "有一段关系，能和各自的生活一起经受变化。"]
    ]
  },
  {
    title: ["When someone close to you is struggling, what do you offer first?", "身边有人遇到难处，你最愿意先做什么？"],
    options: [
      ["hermes", "Put them in touch with someone who might help.", "替他们牵一条线，找一个可能帮得上忙的人。"],
      ["athena", "Help sort out what happened and find a next step.", "陪他们把来龙去脉理清，找出下一步。"],
      ["hestia", "Take something off their hands so they can breathe.", "先接过一件眼前的事，让他们喘口气。"],
      ["artemis", "Give them the room and support to decide for themselves.", "给他们一点余地，支持他们自己作决定。"]
    ]
  },
  {
    title: ["When a plan falls apart, what do you do first?", "事情没按计划走，你会先做什么？"],
    options: [
      ["hestia", "Check in with the people counting on me.", "先问问受影响的人，看看还有哪些约定能兑现。"],
      ["artemis", "Take a moment to see what I am willing to change.", "停一停，想清楚自己愿意接受哪些改变。"],
      ["athena", "Work out what still needs to be done and in what order.", "重新理一遍，分清哪件事最紧要。"],
      ["hermes", "Try a small detour and see where it goes.", "先试一条小路，看看它会通往哪里。"]
    ]
  },
  {
    title: ["What keeps you going when the rewards are slow to come?", "一件事很久没有回响，什么会让你做下去？"],
    options: [
      ["artemis", "I chose this with care, and I still stand by that choice.", "当初是认真选的，如今心里也依然认同。"],
      ["hestia", "Showing up makes someone else’s life a little steadier.", "只要我还在做，就有人能过得踏实一点。"],
      ["hermes", "There is still something here I could not have expected to learn.", "这件事仍会教给我一些没料到的东西。"],
      ["athena", "I can see the problem becoming clearer and the work getting better.", "我看得见事情一点点变清楚，也一点点变好。"]
    ]
  }
];

const byId = (id) => document.getElementById(id);
const characterEntries = Object.entries(characters);
const views = ["home", "quiz", "result"];
const choices = [];
let step = 0;
let activeView = "home";
let galleryOpener;

function portrait(key) {
  return `/assets/${key}.webp`;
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

function renderQuestion(navigate = true) {
  const question = questions[step];
  const last = step === questions.length - 1;
  const heading = byId("question-title");
  const title = locale(...question.title);
  heading.textContent = title;
  heading.setAttribute("aria-label", locale(
    `Question ${step + 1} of ${questions.length}. ${title}`,
    `第 ${step + 1} 题，共 ${questions.length} 题。 ${title}`
  ));
  byId("back").textContent = step === 0 ? locale("Home", "首页") : locale("Back", "上一题");
  byId("next-label").textContent = last ? locale("Reveal", "揭晓") : locale("Continue", "继续");
  byId("next").disabled = choices[step] === undefined;

  byId("progress-segments").replaceChildren(...questions.map((_, index) => {
    const segment = document.createElement("span");
    if (index <= step) segment.classList.add("is-filled");
    if (index === step) segment.classList.add("is-current");
    return segment;
  }));

  byId("options").replaceChildren(...question.options.map(([key, english, chinese]) => {
    const option = document.createElement("label");
    option.className = "option";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = key;
    radio.checked = choices[step] === key;

    const copy = document.createElement("span");
    copy.textContent = locale(english, chinese);

    const marker = document.createElement("span");
    marker.className = "option-marker";
    marker.setAttribute("aria-hidden", "true");

    option.append(radio, copy, marker);
    return option;
  }));

  if (navigate) showView("quiz", heading);
}

function matchCharacter(answers) {
  const totals = Object.fromEntries(characterEntries.map(([key]) => [key, 0]));
  for (const answer of answers) totals[answer] += 1;
  const bestScore = Math.max(...Object.values(totals));

  // Resolve ties by long-term motivation, then mission, vision, ideals and trade-offs.
  const priority = [4, 2, 1, 0, 3];
  return priority.map((index) => answers[index]).find((key) => totals[key] === bestScore);
}

function showResult(navigate = true) {
  const key = matchCharacter(choices);
  const character = characters[key];
  const image = byId("result-image");
  const heading = byId("result-title");
  image.alt = locale(...character.alt);
  image.src = portrait(key);
  heading.textContent = locale(...character.name);
  byId("result-caption").textContent = locale(...character.role);
  byId("result-myth").textContent = locale(...character.myth);
  byId("result-reason").textContent = locale(...character.reason);
  renderCharm(key, choices);
  if (navigate) showView("result", heading);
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
  image.alt = locale(...character.alt);
  image.src = portrait(key);
  byId("detail-title").textContent = locale(...character.name);
  byId("detail-myth").textContent = locale(...character.myth);
  const source = byId("detail-source");
  source.href = character.sourceUrl;
  source.textContent = locale(...character.source);
  byId("detail-title").focus();
}

const galleryNames = characterEntries.map(([key, character]) => {
  const card = document.createElement("button");
  card.className = "gallery-card";
  card.type = "button";
  const artwork = document.createElement("img");
  artwork.src = portrait(key);
  artwork.alt = "";
  artwork.loading = "lazy";
  artwork.width = 800;
  artwork.height = 1000;
  const name = document.createElement("span");
  name.textContent = locale(...character.name);
  card.append(artwork, name);
  card.addEventListener("click", () => renderGallery(key));
  galleryGrid.append(card);
  return [name, character.name];
});

document.addEventListener("localechange", () => {
  for (const [element, name] of galleryNames) element.textContent = locale(...name);
  if (activeView === "quiz") renderQuestion(false);
  if (activeView === "result") showResult(false);
});

document.querySelectorAll("[data-gallery]").forEach((button) => {
  button.addEventListener("click", (event) => {
    galleryOpener = event.currentTarget;
    gallery.showModal();
    renderGallery();
  });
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
