const ans = document.querySelector("#display");

const numbers = document.querySelectorAll(".number");
const operators = document.querySelectorAll(".operator");

let num = "";
let op = "";
let num1 = "";

let resDisplayed = false;

numbers.forEach((button) => {
  button.addEventListener("click", () => {
    if (resDisplayed == true && op == "") {
      num = "";
      num1 = "";
      dot1 = false;
      dot2 = false;
      resDisplayed = false;
    }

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

const equal = document.querySelector("#equalbtn");
const clear = document.querySelector("#clearbtn");
const backspace = document.querySelector("#deletebtn");
const decimal = document.querySelector("#dotbtn");

let dot1 = false;
let dot2 = false;

equal.addEventListener("click", () => {
  let res;
  if (num != "" && op != "" && num1 != "") {
    res = operate(num, op, num1);
    ans.value = res;
    num = res;
    num1 = "";
    op = "";
    resDisplayed = true;
    dot1 = String(num).includes(".");
    dot2 = false;
  }
});

clear.addEventListener("click", () => {
  num1 = "";
  num = "";
  op = "";
  ans.value = "";
  dot1 = false;
  dot2 = false;
});

backspace.addEventListener("click", () => {
  if (op == "") {
    if (num.at(-1) == ".") {
      dot1 = false;
    }
    num = num.slice(0, -1);
  } else if (op != "" && num1 == "") {
    op = "";
  } else {
    if (num1.at(-1) == ".") {
      dot2 = false;
    }
    num1 = num1.slice(0, -1);
  }

  ans.value = op == "" ? num : num + " " + op + " " + num1;
});

decimal.addEventListener("click", () => {
  if (dot1 == false && op == "") {
    num = num == "" ? "0" + "." : num + ".";
    dot1 = true;
  } else if (dot2 == false && op != "") {
    num1 = num1 == "" ? "0" + "." : num1 + ".";
    dot2 = true;
  }

  ans.value = op == "" ? num : num + " " + op + " " + num1;
});

document.addEventListener("keydown", (event) => {
  if (event.key == "Enter" || event.key == "=") {
    equal.click();
  } else if (event.key == "Backspace") {
    backspace.click();
  } else if (event.key == "Escape") {
    clear.click();
  } else if (event.key == ".") {
    decimal.click();
  } else {
    numbers.forEach((button) => {
      if (button.textContent == event.key) {
        button.click();
      }
    });

    operators.forEach((button) => {
      if (button.textContent == event.key) {
        button.click();
      }
    });
  }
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
  if (y == 0) {
    return "Nope.Not today";
  } else {
    return x / y;
  }
}
