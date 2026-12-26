;;;;(function () {
  const isAdmin = location.pathname.endsWith("admin.html");
  const defaults = [
    { text: "You are free; you are free to go to your temples", source: "Constituent Assembly, 11 August 1947" },
    { text: "that has nothing to do with the business of the State.", source: "On religion, caste or creed, 11 August 1947" },
    { text: "take your women along with you as comrades in every sphere of life", source: "Aligarh, March 1944" }
  ];
  let items = defaults, current = 0;
  try { items = JSON.parse(localStorage.getItem("quoteItems")) || defaults; } catch (e) {}

  const oldCard = document.getElementById("quotes");
  if (oldCard) { oldCard.removeAttribute("id"); oldCard.querySelector("p").textContent = "See the quotes below."; }
  const section = document.createElement("section");
  section.className = "block";
  section.id = "quotes";
  document.body.insertBefore(section, document.querySelector("footer"));

  function add(parent, tag, text, onClick) {
    const el = document.createElement(tag);
    el.textContent = text || "";
    if (onClick) { el.className = "quiz-btn"; el.onclick = onClick; }
    parent.appendChild(el);
    return el;
  }
  function save() { localStorage.setItem("quoteItems", JSON.stringify(items)); current = 0; draw(); }
  function edit(item) {
    const text = prompt("Verified quote", item.text);
    if (!text) return false;
    const source = prompt("Source and date", item.source);
    if (!source) return false;
    item.text = text;
    item.source = source;
    return true;
  }
  function download(item) {
    const c = document.createElement("canvas");
    c.width = 1000; c.height = 700;
    const x = c.getContext("2d");
    x.fillStyle = "#063d2c"; x.fillRect(0, 0, 1000, 700);
    x.textAlign = "center"; x.fillStyle = "white"; x.font = "40px Georgia";
    let line = "", y = 240;
    item.text.split(" ").forEach(word => {
      if (x.measureText(line + word).width > 850) { x.fillText(line, 500, y); line = ""; y += 60; }
      line += word + " ";
    });
    x.fillText(line, 500, y);
    x.fillStyle = "#d4af37"; x.font = "28px Georgia";
    x.fillText("Quaid-e-Azam Muhammad Ali Jinnah", 500, y + 100);
    x.fillText(item.source, 500, y + 145);
    const a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = "quaid-quote.png";
    a.click();
  }
  function draw() {
    section.innerHTML = "";
    add(section, "h2", "Golden Words");
    const item = items[current];
    if (item) {
      const card = add(section, "div");
      card.className = "card";
      add(card, "h3", '"' + item.text + '"');
      add(card, "p", item.source);
      add(card, "button", "Next Random Quote", () => {
        if (items.length > 1) current = (current + 1 + Math.floor(Math.random() * (items.length - 1))) % items.length;
        draw();
      });
      const full = '"' + item.text + '" - Quaid-e-Azam, ' + item.source;
      add(card, "button", "Copy", () => navigator.clipboard.writeText(full).then(() => alert("Copied!"), () => alert("Copy failed")));
      add(card, "button", "Share on WhatsApp", () => window.open("https://wa.me/?text=" + encodeURIComponent(full)));
      add(card, "button", "Download Card", () => download(item));
      if (isAdmin) {
        add(card, "button", "Edit", () => { if (edit(item)) save(); });
        add(card, "button", "Delete", () => { if (confirm("Delete this quote?")) { items.splice(current, 1); save(); } });
      }
    }
    if (isAdmin) add(section, "button", "Add Quote", () => {
      const q = { text: "", source: "" };
      if (edit(q)) { items.push(q); save(); }
    });
  }
  draw();
})();
;;;(function () {
  if (location.pathname.endsWith("admin.html")) return;
  const footer = document.querySelector("footer");

  function add(parent, tag, text, onClick) {
    const el = document.createElement(tag);
    el.textContent = text || "";
    if (onClick) { el.className = "quiz-btn"; el.onclick = onClick; }
    parent.appendChild(el);
    return el;
  }
  function block(title) {
    const section = document.createElement("section");
    section.className = "block";
    document.body.insertBefore(section, footer);
    add(section, "h2", title);
    const card = add(section, "div");
    card.className = "card";
    return card;
  }

  const facts = [
    "Quaid-e-Azam was born in Karachi on 25 December 1876.",
    "He studied law at Lincoln's Inn in London.",
    "His sister Fatima Jinnah was a dentist and his close companion in politics.",
    "He was the first Governor-General of Pakistan.",
    "His tomb, Mazar-e-Quaid, is in Karachi."
  ];
  const factCard = block("Did You Know?");
  const factText = add(factCard, "p", facts[0]);
  let f = 0;
  add(factCard, "button", "Next Fact", () => { f = (f + 1) % facts.length; factText.textContent = facts[f]; });

  const gameCard = block("Memory Card Game");
  const pairs = [["1876", "Birth"], ["1896", "Barrister"], ["1916", "Lucknow Pact"], ["1929", "Fourteen Points"], ["1940", "Lahore Resolution"], ["1947", "Independence"]];
  function startGame() {
    gameCard.innerHTML = "";
    const info = add(gameCard, "p", "Match each year with its event.");
    const grid = add(gameCard, "div");
    grid.className = "cards";
    let open = [], found = 0, moves = 0;
    const deck = pairs.flatMap((p, id) => p.map(label => ({ id: id, label: label }))).sort(() => Math.random() - 0.5);
    deck.forEach(card => {
      const btn = add(grid, "button", "?", () => {
        if (open.length === 2 || btn.textContent !== "?") return;
        btn.textContent = card.label;
        open.push({ btn: btn, id: card.id });
        if (open.length < 2) return;
        moves++;
        if (open[0].id === open[1].id) {
          open = [];
          found++;
          info.textContent = found === pairs.length ? "You won in " + moves + " moves!" : "Correct match!";
        } else {
          setTimeout(() => { open.forEach(o => o.btn.textContent = "?"); open = []; }, 900);
        }
      });
    });
    add(gameCard, "button", "Restart Game", startGame);
  }
  startGame();

  const pledge = "I pledge to serve Pakistan with Unity, Faith and Discipline.";
  const pledgeCard = block("My Pledge");
  add(pledgeCard, "p", pledge);
  const nameBox = add(pledgeCard, "input");
  nameBox.className = "quiz-btn";
  nameBox.placeholder = "Your name";
  add(pledgeCard, "button", "Download Pledge Certificate", () => {
    const name = nameBox.value.trim();
    if (!name) return alert("Please write your name.");
    const c = document.createElement("canvas");
    c.width = 1000; c.height = 600;
    const x = c.getContext("2d");
    x.fillStyle = "#063d2c"; x.fillRect(0, 0, 1000, 600);
    x.strokeStyle = "#d4af37"; x.lineWidth = 8; x.strokeRect(30, 30, 940, 540);
    x.textAlign = "center"; x.fillStyle = "#d4af37"; x.font = "48px Georgia";
    x.fillText("My Pledge for Pakistan", 500, 150);
    x.fillStyle = "white"; x.font = "42px Georgia";
    x.fillText(name, 500, 280, 850);
    x.font = "28px Georgia";
    x.fillText(pledge, 500, 390, 880);
    const a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = "my-pledge.png";
    a.click();
  });
})()
;;;(function () {
  if (location.pathname.endsWith("admin.html")) return;
  let lang = "en";
  try { lang = localStorage.getItem("lang") || "en"; } catch (e) {}

  const btn = document.createElement("button");
  btn.textContent = lang === "ur" ? "English" : "اردو";
  btn.style.cssText = "background:#d4af37;border:none;border-radius:20px;padding:2px 16px;cursor:pointer";
  btn.onclick = () => { localStorage.setItem("lang", lang === "ur" ? "en" : "ur"); location.reload(); };
  document.querySelector("nav").appendChild(btn);
  if (lang !== "ur") return;

  const words = {
    "Home": "صفحہ اول", "His Journey": "ان کا سفر", "Museum": "عجائب گھر", "Quiz": "کوئز", "Golden Words": "سنہری الفاظ",
    "THE QUAID LEGACY": "قائد کی میراث", "A Nation. A Vision. An Eternal Legacy.": "ایک قوم۔ ایک خواب۔ ایک لازوال میراث۔",
    "25 December 1876 – 11 September 1948": "۲۵ دسمبر ۱۸۷۶ – ۱۱ ستمبر ۱۹۴۸",
    "Enter Experience": "آغاز کریں", "Explore the Legacy": "میراث کو دریافت کریں", "Digital Museum": "ڈیجیٹل عجائب گھر", "Knowledge Arena": "علمی مقابلہ",
    "See the timeline below.": "نیچے ٹائم لائن دیکھیں۔", "See the gallery below.": "نیچے تصاویر دیکھیں۔", "Try the quiz below.": "نیچے کوئز حل کریں۔", "See the quotes below.": "نیچے اقوال دیکھیں۔",
    "Choose your level:": "اپنا درجہ منتخب کریں:", "Beginner": "ابتدائی", "Intermediate": "درمیانہ", "Advanced": "اعلیٰ",
    "Next": "اگلا", "✅ Correct!": "✅ درست!", "Your Result": "آپ کا نتیجہ", "Restart Quiz": "دوبارہ شروع کریں",
    "🥇 Gold Badge": "🥇 سونے کا تمغہ", "🥈 Silver Badge": "🥈 چاندی کا تمغہ", "📘 Keep Learning": "📘 سیکھتے رہیں",
    "Birth": "پیدائش", "Barrister": "بیرسٹر", "Lucknow Pact": "میثاقِ لکھنؤ", "Fourteen Points": "چودہ نکات", "Lahore Resolution": "قراردادِ لاہور", "Independence": "آزادی", "Final Year": "آخری سال",
    "Born on 25 December in Karachi.": "۲۵ دسمبر کو کراچی میں پیدا ہوئے۔",
    "Qualified as a barrister from Lincoln's Inn, London.": "لنکنز اِن، لندن سے بیرسٹر بنے۔",
    "Played a key role in the agreement between the Congress and the Muslim League.": "کانگریس اور مسلم لیگ کے معاہدے میں اہم کردار ادا کیا۔",
    "Presented proposals to protect the political rights of Muslims.": "مسلمانوں کے سیاسی حقوق کے تحفظ کے لیے تجاویز پیش کیں۔",
    "The Muslim League passed the resolution under his leadership.": "ان کی قیادت میں مسلم لیگ نے قرارداد منظور کی۔",
    "Pakistan was created and he became its first Governor-General.": "پاکستان بنا اور وہ پہلے گورنر جنرل بنے۔",
    "Passed away on 11 September in Karachi.": "۱۱ ستمبر کو کراچی میں وفات پائی۔",
    "Next Random Quote": "اگلا قول", "Copy": "کاپی", "Share on WhatsApp": "واٹس ایپ پر بھیجیں", "Download Card": "کارڈ ڈاؤن لوڈ کریں",
    "Did You Know?": "کیا آپ جانتے ہیں؟", "Next Fact": "اگلی معلومات", "Memory Card Game": "یادداشت کا کھیل", "Match each year with its event.": "ہر سال کو اس کے واقعے سے ملائیں۔", "Correct match!": "درست جوڑی!", "Restart Game": "کھیل دوبارہ شروع کریں",
    "My Pledge": "میرا عہد", "Download Pledge Certificate": "عہد نامہ ڈاؤن لوڈ کریں",
    "The Quaid Legacy | A student tribute project, 2026": "قائد کی میراث | طالب علم کا خراجِ عقیدت، ۲۰۲۶"
  };

  const font = document.createElement("link");
  font.rel = "stylesheet";
  font.href = "https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu&display=swap";
  document.head.appendChild(font);
  const style = document.createElement("style");
  style.textContent = "body, h1, h2, h3, button, input { font-family: 'Noto Nastaliq Urdu', serif; line-height: 2.2; }";
  document.head.appendChild(style);
  document.documentElement.lang = "ur";
  document.documentElement.dir = "rtl";

  function translate() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const text = node.nodeValue.trim();
      const year = text.match(/^(\d{4}) - (.+)$/);
      if (words[text]) node.nodeValue = words[text];
      else if (year && words[year[2]]) node.nodeValue = year[1] + " - " + words[year[2]];
    }
  }
  translate();
  new MutationObserver(translate).observe(document.body, { childList: true, subtree: true });
})();
;(function () {
  if (location.pathname.endsWith("admin.html")) return;
  const nav = document.querySelector("nav");
  const langButton = nav.querySelector("button");
  const urdu = document.documentElement.lang === "ur";
  const links = [
    ["facts", "Facts", "معلومات", "Did You Know?", "کیا آپ جانتے ہیں؟"],
    ["game", "Games", "کھیل", "Memory Card Game", "یادداشت کا کھیل"],
    ["pledge", "Pledge", "عہد", "My Pledge", "میرا عہد"]
  ];
  links.forEach(([id, english, urduName, heading, urduHeading]) => {
    const title = [...document.querySelectorAll("h2")].find(h => h.textContent === heading || h.textContent === urduHeading);
    if (!title) return;
    title.parentElement.id = id;
    const a = document.createElement("a");
    a.href = "#" + id;
    a.textContent = urdu ? urduName : english;
    nav.insertBefore(a, langButton);
  });
})();