const defaultQuestions = [
  { level: "Beginner", q: "In which city was Quaid-e-Azam born?", options: ["Lahore", "Karachi", "Delhi"], answer: 1 },
  { level: "Beginner", q: "When did Pakistan become independent?", options: ["14 August 1947", "23 March 1940", "11 September 1948"], answer: 0 },
  { level: "Beginner", q: "Who was the first Governor-General of Pakistan?", options: ["Liaquat Ali Khan", "Allama Iqbal", "Muhammad Ali Jinnah"], answer: 2 },
  { level: "Intermediate", q: "Where did Jinnah qualify as a barrister?", options: ["Lincoln's Inn", "Oxford University", "Aligarh"], answer: 0 },
  { level: "Intermediate", q: "In which year was the Lahore Resolution passed?", options: ["1930", "1940", "1946"], answer: 1 },
  { level: "Intermediate", q: "When did Quaid-e-Azam pass away?", options: ["16 October 1951", "21 April 1938", "11 September 1948"], answer: 2 },
  { level: "Advanced", q: "In which year was the Lucknow Pact signed?", options: ["1916", "1919", "1927"], answer: 0 },
  { level: "Advanced", q: "In which year did Jinnah present his Fourteen Points?", options: ["1919", "1929", "1935"], answer: 1 },
  { level: "Advanced", q: "Which party did Jinnah join in 1906?", options: ["Unionist Party", "Muslim League", "Indian National Congress"], answer: 2 }
];

let questions = defaultQuestions;
try {
  questions = JSON.parse(localStorage.getItem("quizQuestions")) || defaultQuestions;
} catch (e) {}

const box = document.getElementById("quizBox");
let list = [], current = 0, score = 0;

function make(tag, text, onClick) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (onClick) { el.className = "quiz-btn"; el.onclick = onClick; }
  box.appendChild(el);
  return el;
}

function showLevels() {
  box.innerHTML = "";
  make("p", "Choose your level:");
  ["Beginner", "Intermediate", "Advanced"].forEach(level => {
    make("button", level, () => {
      list = questions.filter(item => item.level === level);
      current = 0;
      score = 0;
      showQuestion();
    });
  });
}

function showQuestion() {
  box.innerHTML = "";
  if (current >= list.length) return showResult();
  const item = list[current];
  make("p", "Question " + (current + 1) + " of " + list.length);
  make("h3", item.q);
  const buttons = item.options.map((option, i) =>
    make("button", option, () => {
      buttons.forEach(b => b.disabled = true);
      const correct = i === item.answer;
      if (correct) score++;
      make("p", correct ? "✅ Correct!" : "❌ Wrong. Correct answer: " + item.options[item.answer]);
      make("button", "Next", () => { current++; showQuestion(); });
    })
  );
}

function showResult() {
  const percent = list.length ? Math.round(score / list.length * 100) : 0;
  make("h3", "Your Result");
  make("p", "Score: " + score + " / " + list.length + " (" + percent + "%)");
  make("p", percent === 100 ? "🥇 Gold Badge" : percent >= 60 ? "🥈 Silver Badge" : "📘 Keep Learning");
  make("button", "Restart Quiz", showLevels);
}

showLevels();const extra = [
  ["Beginner", "On which date was Quaid-e-Azam born?", "25 December 1876", "14 August 1876", "9 November 1877", 0],
  ["Beginner", "What does 'Quaid-e-Azam' mean?", "Great Poet", "Great Leader", "Great Teacher", 1],
  ["Beginner", "In which city is Quaid-e-Azam's tomb?", "Lahore", "Islamabad", "Karachi", 2],
  ["Beginner", "What was Pakistan's first capital?", "Karachi", "Islamabad", "Rawalpindi", 0],
  ["Beginner", "Which sister of the Quaid supported him in politics?", "Shirin Jinnah", "Fatima Jinnah", "Rahmat Jinnah", 1],
  ["Beginner", "When is Pakistan Day celebrated?", "6 September", "9 November", "23 March", 2],
  ["Beginner", "What was Quaid-e-Azam's profession?", "Lawyer", "Doctor", "Engineer", 0],
  ["Beginner", "Who was Pakistan's first Prime Minister?", "Ayub Khan", "Liaquat Ali Khan", "Iskander Mirza", 1],
  ["Intermediate", "Who moved the Lahore Resolution?", "Allama Iqbal", "Liaquat Ali Khan", "A. K. Fazlul Huq", 2],
  ["Intermediate", "Where was the 1940 Muslim League session held?", "Minto Park, Lahore", "Dhaka", "Aligarh", 0],
  ["Intermediate", "Where was the Muslim League founded in 1906?", "Lahore", "Dhaka", "Delhi", 1],
  ["Intermediate", "What was the name of Quaid's father?", "Poonja Gokuldas", "Ahmed Ali", "Jinnahbhai Poonja", 2],
  ["Intermediate", "Which Karachi school did Jinnah attend?", "Sindh Madressatul Islam", "Aitchison College", "Islamia College", 0],
  ["Intermediate", "What was the name of Quaid's mother?", "Ratanbai", "Mithibai", "Fatima", 1],
  ["Intermediate", "In which year did Iqbal give the Allahabad Address?", "1927", "1935", "1930", 2],
  ["Intermediate", "Who called Jinnah the Ambassador of Hindu-Muslim Unity?", "Sarojini Naidu", "Gandhi", "Nehru", 0],
  ["Advanced", "In which year was the Nehru Report published?", "1924", "1928", "1932", 1],
  ["Advanced", "Jinnah left the Imperial Legislative Council in 1919 to protest which law?", "Press Act", "Government of India Act", "Rowlatt Act", 2],
  ["Advanced", "When did the League observe the Day of Deliverance?", "22 December 1939", "23 March 1940", "16 August 1946", 0],
  ["Advanced", "In which year was the Simla Conference led by Lord Wavell?", "1942", "1945", "1947", 1],
  ["Advanced", "In which year did the Cabinet Mission arrive?", "1940", "1944", "1946", 2],
  ["Advanced", "What was the date of Direct Action Day?", "16 August 1946", "3 June 1947", "11 August 1947", 0],
  ["Advanced", "Who announced the 3 June Plan of 1947?", "Lord Wavell", "Lord Mountbatten", "Lord Linlithgow", 1],
  ["Advanced", "When did the Quaid inaugurate the State Bank of Pakistan?", "14 August 1947", "23 March 1948", "1 July 1948", 2]
];
if (!localStorage.getItem("extraAdded")) {
  extra.forEach(([level, q, a, b, c, answer]) => {
    if (!questions.some(item => item.q === q)) questions.push({ level: level, q: q, options: [a, b, c], answer: answer });
  });
  localStorage.setItem("quizQuestions", JSON.stringify(questions));
  localStorage.setItem("extraAdded", "yes");
}
