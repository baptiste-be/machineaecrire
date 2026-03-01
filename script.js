const keysLayout = "AZERTYUIOPQSDFGHJKLMWXCVBN".split("");
const keysContainer = document.getElementById("keys");
const paper = document.getElementById("paper");
const carriage = document.getElementById("carriage");
const roller = carriage.querySelector(".roller");

const spaceBtn = document.getElementById("spaceBtn");
const backBtn = document.getElementById("backBtn");
const lineBtn = document.getElementById("lineBtn");
const resetBtn = document.getElementById("resetBtn");

const state = {
  lines: [""],
  line: 0,
  maxPerLine: 42,
};

function buildKeys() {
  keysLayout.forEach((key) => {
    const btn = document.createElement("button");
    btn.className = "key";
    btn.type = "button";
    btn.textContent = key;
    btn.dataset.key = key;
    btn.addEventListener("click", () => typeCharacter(key));
    keysContainer.appendChild(btn);
  });
}

function setPaper() {
  paper.textContent = state.lines.join("\n");
  const charsOnCurrentLine = state.lines[state.line].length;
  const slideAmount = Math.min(charsOnCurrentLine * 8, 320);
  carriage.style.setProperty("--carriage-x", `${slideAmount}px`);
  carriage.classList.add("carriage-shift");
}

function punchAnimation(letter) {
  const keyElement = [...document.querySelectorAll(".key")].find((el) => el.dataset.key === letter);
  if (keyElement) {
    keyElement.classList.add("pressed");
    setTimeout(() => keyElement.classList.remove("pressed"), 90);
  }

  roller.classList.add("roller-spin");
  setTimeout(() => roller.classList.remove("roller-spin"), 140);
}

function typeCharacter(char) {
  const current = state.lines[state.line];
  if (current.length >= state.maxPerLine) {
    newLine();
  }

  state.lines[state.line] += char;
  punchAnimation(char);
  setPaper();
}

function addSpace() {
  typeCharacter(" ");
}

function backspace() {
  let current = state.lines[state.line];
  if (current.length > 0) {
    state.lines[state.line] = current.slice(0, -1);
  } else if (state.line > 0) {
    state.lines.pop();
    state.line -= 1;
  }
  setPaper();
}

function newLine() {
  if (state.lines.length > 5) {
    state.lines.shift();
  } else {
    state.line += 1;
  }
  state.lines[state.line] = state.lines[state.line] || "";
  roller.classList.add("roller-spin");
  setTimeout(() => roller.classList.remove("roller-spin"), 180);
  setPaper();
}

function resetPaper() {
  state.lines = [""];
  state.line = 0;
  setPaper();
}

function handleKeyboard(event) {
  const key = event.key.toUpperCase();
  if (keysLayout.includes(key)) {
    typeCharacter(key);
    return;
  }

  if (event.key === " ") {
    event.preventDefault();
    addSpace();
  }

  if (event.key === "Backspace") {
    event.preventDefault();
    backspace();
  }

  if (event.key === "Enter") {
    newLine();
  }
}

spaceBtn.addEventListener("click", addSpace);
backBtn.addEventListener("click", backspace);
lineBtn.addEventListener("click", newLine);
resetBtn.addEventListener("click", resetPaper);
document.addEventListener("keydown", handleKeyboard);

buildKeys();
setPaper();
