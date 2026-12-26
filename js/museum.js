(function () {
  const isAdmin = location.pathname.endsWith("admin.html");
  const blank = [{ caption: "Picture 1", source: "", image: "" }, { caption: "Picture 2", source: "", image: "" }, { caption: "Picture 3", source: "", image: "" }];
  let items = blank, portrait = "";
  try {
    items = JSON.parse(localStorage.getItem("museumItems")) || blank;
    portrait = localStorage.getItem("portrait") || "";
  } catch (e) {}

  function add(parent, tag, text, onClick) {
    const el = document.createElement(tag);
    el.textContent = text || "";
    if (onClick) { el.className = "quiz-btn"; el.onclick = onClick; }
    parent.appendChild(el);
    return el;
  }

  function save() {
    try {
      localStorage.setItem("museumItems", JSON.stringify(items));
      localStorage.setItem("portrait", portrait);
    } catch (e) { alert("Storage is full. Use a smaller picture or delete one."); }
    draw();
  }

  function pick(done) {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 700 / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = img.width * scale;
        c.height = img.height * scale;
        const ctx = c.getContext("2d");
        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        done(c.toDataURL("image/jpeg", 0.8));
      };
      img.src = URL.createObjectURL(input.files[0]);
    };
    input.click();
  }

  function picture(parent, data, label) {
    if (!data) { add(parent, "div", label).className = "placeholder photo"; return; }
    const img = add(parent, "img");
    img.src = data;
    img.alt = label;
    img.className = "photo";
  }

  const section = document.createElement("section");
  section.className = "block";
  section.id = "museum";
  const oldCard = document.getElementById("museum");
  if (oldCard) { oldCard.removeAttribute("id"); oldCard.querySelector("p").textContent = "See the gallery below."; }
  const footer = document.querySelector("footer");
  document.body.insertBefore(section, footer);
  add(section, "h2", "Digital Museum");
  const top = add(section, "div");
  const search = add(section, "input");
  search.className = "quiz-btn";
  search.placeholder = "Search pictures";
  const grid = add(section, "div");
  grid.className = "cards";
  search.oninput = draw;

  function draw() {
    top.innerHTML = "";
    grid.innerHTML = "";
    const hero = document.querySelector(".hero .placeholder, .hero .portrait");
    if (hero && portrait) {
      const img = document.createElement("img");
      img.src = portrait;
      img.alt = "Quaid-e-Azam";
      img.className = "portrait";
      hero.replaceWith(img);
    }
    if (isAdmin) {
      const card = add(top, "div");
      card.className = "card";
      add(card, "h3", "Homepage Portrait");
      picture(card, portrait, "Portrait Placeholder");
      add(card, "button", "Add / Change Portrait", () => pick(d => { portrait = d; save(); }));
      add(card, "button", "Delete Portrait", () => { if (confirm("Delete portrait?")) { portrait = ""; save(); } });
      add(card, "button", "Add New Gallery Item", () => { items.push({ caption: "New picture", source: "", image: "" }); save(); });
    }
    items.forEach((item, i) => {
      if (!(item.caption + " " + item.source).toLowerCase().includes(search.value.toLowerCase())) return;
      const card = add(grid, "div");
      card.className = "card";
      picture(card, item.image, "Image Placeholder");
      add(card, "h3", item.caption);
      if (item.source) add(card, "p", "Source: " + item.source);
      if (isAdmin) {
        add(card, "button", "Add / Change Picture", () => pick(d => { item.image = d; save(); }));
        add(card, "button", "Edit Caption", () => {
          const caption = prompt("Caption", item.caption);
          if (caption === null) return;
          const source = prompt("Source of picture", item.source);
          item.caption = caption;
          item.source = source || "";
          save();
        });
        add(card, "button", "Delete", () => { if (confirm("Delete this item?")) { items.splice(i, 1); save(); } });
      }
    });
  }

  draw();
})();
