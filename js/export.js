if (location.pathname.endsWith("admin.html")) {
  const btn = document.createElement("button");
  btn.className = "quiz-btn";
  btn.textContent = "Download Website Data";
  btn.onclick = () => {
    let code = "";
    ["quizQuestions", "museumItems", "portrait", "timelineItems", "quoteItems"].forEach(key => {
      const value = localStorage.getItem(key);
      if (value) code += "if (!localStorage.getItem('" + key + "')) localStorage.setItem('" + key + "', " + JSON.stringify(value) + ");\n";
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
    a.download = "data.js";
    a.click();
  };
  document.body.prepend(btn);
}