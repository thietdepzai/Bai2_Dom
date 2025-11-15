function input(value) {
  const display = document.getElementById("display");
  if (display.innerText === "0") display.innerText = value;
  else display.innerText += value;
}

function clearDisplay() {
  document.getElementById("display").innerText = "0";
}

function deleteDigit() {
  const display = document.getElementById("display");
  let current = display.innerText;
  current = current.slice(0, -1);
  display.innerText = current.length ? current : "0";
}

function calculate() {
  const display = document.getElementById("display");
  try {
    let result = eval(display.innerText);
    if (result === Infinity || isNaN(result)) throw "Lỗi";
    display.innerText = result;
  } catch (e) {
    display.innerText = "Lỗi";
    setTimeout(() => (display.innerText = "0"), 1000);
  }
}
