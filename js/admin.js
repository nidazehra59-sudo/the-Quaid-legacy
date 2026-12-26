let editIndex = null;
const field = id => document.getElementById(id);

function saveAll() {
  localStorage.setItem("quizQuestions", JSON.stringify(questions));
  editIndex = null;
  ["question", "opt0", "opt1", "opt2"].forEach(id => field(id).value = "");
  showList();
}

function showList() {
  const area = field("questionList");
  area.innerHTML = "";
  questions.forEach((item, i) => {
    const card = document.createElement("div");
    card.className = "card";
    const text = document.createElement("p");
    text.textContent = item.level + ": " + item.q;
    card.appendChild(text);

    ["Edit", "Delete"].forEach(name => {
      const btn = document.createElement("button");
      btn.className = "quiz-btn";
      btn.textContent = name;
      btn.onclick = () => {
        if (name === "Edit") {
          editIndex = i;
          field("level").value = item.level;
          field("question").value = item.q;
          item.options.forEach((o, n) => field("opt" + n).value = o);
          field("answer").value = item.answer;
          window.scrollTo(0, 0);
        } else if (confirm("Delete this question?")) {
          questions.splice(i, 1);
          saveAll();
        }
      };
      card.appendChild(btn);
    });
    area.appendChild(card);
  });
}

field("saveBtn").onclick = () => {
  const item = {
    level: field("level").value,
    q: field("question").value.trim(),
    options: [0, 1, 2].map(n => field("opt" + n).value.trim()),
    answer: Number(field("answer").value)
  };
  if (!item.q || item.options.includes("")) return alert("Please fill all fields.");
  if (editIndex === null) questions.push(item);
  else questions[editIndex] = item;
  saveAll();
};

showList();