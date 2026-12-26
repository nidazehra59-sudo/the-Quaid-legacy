(function () {
  const isAdmin = location.pathname.endsWith("admin.html");
  const defaults = [
    { year: "1876", title: "Birth", text: "Born on 25 December in Karachi." },
    { year: "1896", title: "Barrister", text: "Qualified as a barrister from Lincoln's Inn, London." },
    { year: "1916", title: "Lucknow Pact", text: "Played a key role in the agreement between the Congress and the Muslim League." },
    { year: "1929", title: "Fourteen Points", text: "Presented proposals to protect the political rights of Muslims." },
    { year: "1940", title: "Lahore Resolution", text: "The Muslim League passed the resolution under his leadership." },
    { year: "1947", title: "Independence", text: "Pakistan was created and he became its first Governor-General." },
    { year: "1948", title: "Final Year", text: "Passed away on 11 September in Karachi." }
  ];
  let items = defaults;
  try { items = JSON.parse(localStorage.getItem("timelineItems")) || defaults; } catch (e) {}

  const oldCard = document.getElementById("life");
  if (oldCard) { oldCard.removeAttribute("id"); oldCard.querySelector("p").textContent = "See the timeline below."; }
  const section = document.createElement("section");
  section.className = "block";
  section.id = "life";
  document.body.insertBefore(section, document.getElementById("quiz") || document.querySelector("footer"));

  function add(parent, tag, text, onClick) {
    const el = document.createElement(tag);
    el.textContent = text || "";
    if (onClick) { el.className = "quiz-btn"; el.onclick = onClick; }
    parent.appendChild(el);
    return el;
  }
  function save() { localStorage.setItem("timelineItems", JSON.stringify(items)); draw(); }
  function edit(item) {
    const year = prompt("Year", item.year);
    if (!year) return false;
    const title = prompt("Title", item.title);
    if (!title) return false;
    const text = prompt("Description", item.text);
    if (!text) return false;
    Object.assign(item, { year: year, title: title, text: text });
    return true;
  }
  function draw() {
    section.innerHTML = "";
    add(section, "h2", "His Journey");
    if (isAdmin) add(section, "button", "Add Timeline Event", () => {
      const item = { year: "", title: "", text: "" };
      if (edit(item)) { items.push(item); save(); }
    });
    items.sort((a, b) => parseInt(a.year) - parseInt(b.year));
    items.forEach((item, i) => {
      const card = add(section, "details");
      card.className = "card";
      card.style.marginTop = "14px";
      add(card, "summary", item.year + " - " + item.title);
      add(card, "p", item.text);
      if (isAdmin) {
        add(card, "button", "Edit", () => { if (edit(item)) save(); });
        add(card, "button", "Delete", () => { if (confirm("Delete this event?")) { items.splice(i, 1); save(); } });
      }
    });
  }
  draw();
})();