"use strict";

//*setTimeout
//*setInterval

function timeOutAction() {
  console.log("Hello");
}

console.log("Before timeout");
const timeoutId = setTimeout(timeOutAction, 1000);
console.log("After timeout");
clearTimeout(timeoutId);

let i = 0;
function intervalHendler() {
  if (i === 5) {
     return clearInterval(intervalId);
  }
  console.log("object >> ", ++i);
}

console.log("Before interval");
// const intervalId = setInterval(intervalHendler, 1000);
console.log("After interval");
// clearInterval(intervalId)

const discountBtn = document.querySelector("button");
function deleteBtn (){
    discountBtn.remove()
}

// setTimeout(deleteBtn, 5000)

//* При натисканні на кнопку перефарбувати іі через 2 секунди
//* * після натискання на кнопку змінювати іі колір кожнв дві секунди рандомно
const colorBtn = document.querySelector('.color')
function changeColor(e){
    setTimeout(() => {e.target.style.color = 'yellow'}, 2000)
}

colorBtn.onclick = changeColor;

