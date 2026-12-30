const display = document.querySelector("output");
const pad = document.querySelector("section");
let previous = 0,
  operator = "",
  fresh = true;
function calculate(a, b) {
  switch (operator) {
    case "+":
      return a + b;
    case "−":
      return a - b;
    case "×":
      return a * b;
    case "÷":
      return a / b;
    default:
      return b;
  }
}
function show(n) {
  display.value = Number.isFinite(n)
    ? String(Number(n.toPrecision(12)))
    : "Error";
}
function press(key) {
  if (key === "AC" || display.value === "Error") {
    show(0);
    previous = 0;
    operator = "";
    fresh = true;
    if (key === "AC") return;
  }
  if (/^[0-9.]+$/.test(key)) {
    let value = fresh ? "0" : display.value;
    if (key === "." && value.includes(".")) return;
    display.value = (value === "0" && key !== "." ? "" : value) + key;
    if (display.value === "00") show(0);
    fresh = false;
    return;
  }
  const current = Number(display.value);
  if (key === "%") {
    show(current / 100);
    fresh = false;
    return;
  }
  if (!fresh || !operator) previous = calculate(previous, current);
  show(previous);
  operator = key === "=" ? "" : key;
  fresh = true;
}
for (const key of "AC 00 % ÷ 7 8 9 × 4 5 6 − 1 2 3 + 0 . =".split(" ")) {
  const button = document.createElement("button");
  button.textContent = key;
  if (key === "0") button.className = "zero";
  button.onclick = () => press(key);
  pad.append(button);
}
