// 1.

const ex1Btn1 = document.querySelector("#ex1Btn1");
const ex1Btn2 = document.querySelector("#ex1Btn2");
const ex1Btn3 = document.querySelector("#ex1Btn3");

const ex1Txt = document.querySelector("#ex1Txt");

let n = 0;

ex1Btn1.addEventListener("click", function () {
  n++;
  ex1Txt.textContent = n;
});

ex1Btn2.addEventListener("click", function () {
  n--;
  ex1Txt.textContent = n;
});

ex1Btn3.addEventListener("click", function () {
  n = 0;
  ex1Txt.textContent = n;
});

// 2.

const ex2Div = document.querySelector("#ex2Div");

const ex2RedBtn = document.querySelector("#ex2RedBtn");
const ex2OrangeBtn = document.querySelector("#ex2OrangeBtn");
const ex2GreenBtn = document.querySelector("#ex2GreenBtn");
const ex2YellowBtn = document.querySelector("#ex2YellowBtn");
const ex2PurpleBtn = document.querySelector("#ex2PurpleBtn");

const colorHistory = document.querySelector("#colorHistory");

function changeColor(color) {
  ex2Div.style.backgroundColor = color;
}

function createDiv(color) {
  const div = document.createElement("div");
  colorHistory.appendChild(div);
  div.classList.add("colorHistoryDiv");
  div.style.backgroundColor = color;
}

ex2RedBtn.addEventListener("click", function () {
  changeColor("red");
  createDiv("red");
});

ex2OrangeBtn.addEventListener("click", function () {
  changeColor("orange");
  createDiv("orange");
});

ex2GreenBtn.addEventListener("click", function () {
  changeColor("green");
  createDiv("green");
});

ex2YellowBtn.addEventListener("click", function () {
  changeColor("yellow");
  createDiv("yellow");
});

ex2PurpleBtn.addEventListener("click", function () {
  changeColor("purple");
  createDiv("purple");
});

// 3.

const ex3Input = document.querySelector("#ex3Input");
const ex3Btn = document.querySelector("#ex3Btn");
const ex3List = document.querySelector("#ex3List");

ex3Btn.addEventListener("click", function () {
  const listItem = document.createElement("li");
  listItem.textContent = ex3Input.value;
  ex3List.appendChild(listItem);
  ex3Input.value = "";
});
