"use strict";

// Function declaration
// function summ(a, b) {
//   console.log(a + b);
//   return a + b;
// }
// console.log(summ(2, 3));

//Function Expression
// const showDivide = function (c, d) {
//   return summ(c, d);
// };
//
// console.log(showDivide(7, 6));
//
// const newFunc = showDivide;
// console.log(newFunc(2, 3));

//Check age

let age = 10;
let welcome;
if (age < 18) {
  //   function welcome() {
  // console.log("You are too musch young!!!");
  //   }
  welcome = function () {
    console.log("You are too musch young!!!");
  };
  //   welcome();
} else {
  //   function welcome() {
  // console.log("You are enough adult!!!");
  //   }
  welcome = function () {
    console.log("You are enough adult!!!");
  };
}
//welcome();

//Arrow function

const function3 = (par) => par * 2;
console.log(function3(5));
