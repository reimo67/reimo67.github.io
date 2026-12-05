const programs = [
  { file: "total.py", code: "pens = 3\npens = pens + 2\nprint(pens)", answers: ["3", "5", "32"], correct: "5", why: "The second line adds 2 to 3 and stores 5 back in pens." },
  { file: "echo.py", code: 'sound = "ha"\nprint(sound * 3)', answers: ["hahaha", "ha3", "ha ha ha"], correct: "hahaha", why: "Multiplying a string repeats its characters. Python adds no spaces between copies." },
  { file: "label.py", code: 'score = 7\nprint("Score:", score + 1)', answers: ["Score: 7", "Score:8", "Score: 8"], correct: "Score: 8", why: "Python evaluates 7 + 1 first. The comma in print adds a space between the label and 8." }
];
let current = 0;
const quiz = document.getElementById("quiz");
const feedback = document.getElementById("feedback");
const advance = document.getElementById("advance");
function render() {
  const task = programs[current];
  document.getElementById("file").textContent = "0" + (current + 1) + " / 03 · " + task.file;
  document.getElementById("program").textContent = task.code;
  const options = document.getElementById("options");
  options.replaceChildren();
  for (const answer of task.answers) {
    const label = document.createElement("label");
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = answer;
    radio.required = true;
    label.append(radio, document.createTextNode(answer));
    options.append(label);
  }
  feedback.textContent = "";
  advance.hidden = true;
  quiz.querySelector("fieldset").disabled = false;
  quiz.querySelector("button").hidden = false;
}
quiz.addEventListener("submit", event => {
  event.preventDefault();
  const task = programs[current];
  if (new FormData(quiz).get("answer") !== task.correct) {
    feedback.textContent = "Try again. " + task.why;
    return;
  }
  feedback.textContent = "Correct. " + task.why;
  quiz.querySelector("fieldset").disabled = true;
  quiz.querySelector("button").hidden = true;
  advance.textContent = current === programs.length - 1 ? "All three complete · Practise again" : "Next program →";
  advance.hidden = false;
  advance.focus();
});
advance.addEventListener("click", () => {
  current = (current + 1) % programs.length;
  render();
  quiz.querySelector("input").focus();
});
render();
