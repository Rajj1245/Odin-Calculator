const ans = document.querySelector("#display");

const numbers = document.querySelectorAll(".number");
const operators = document.querySelectorAll(".operator");

let num = "";
let op = "";
let num1 = "";

numbers.forEach((button) => {
  button.addEventListener("click", () => {
    if (op == "") {
      num = num + button.textContent;
    } else {
      num1 = num1 + button.textContent;
    }

    ans.value = op == "" ? num : num + " " + op + " " + num1;
  });
});

operators.forEach((button) => {
  button.addEventListener("click", () => {
    op = button.textContent;
    ans.value = num + " " + op;
  });
});

function operate(x, op, y) {
  x = Number(x);
  y = Number(y);

  if (op == "+") {
    return addno(x, y);
  } else if (op == "-") {
    return subno(x, y);
  } else if (op == "*") {
    return mulno(x, y);
  } else if (op == "/") {
    return divno(x, y);
  }
}

function addno(x, y) {
  return x + y;
}

function subno(x, y) {
  return x - y;
}

function mulno(x, y) {
  return x * y;
}

function divno(x, y) {
  return x / y;
}
