"use strict";

// Function declaration
function summ(a, b) {
  //   console.log(a + b);
  return a + b;
}
console.log(summ(2, 3));

//Function Expression
const showDivide = function (c, d) {
  return summ(c, d);
};

console.log(showDivide(7, 6));

const newFunc = showDivide;
console.log(newFunc(2, 3));