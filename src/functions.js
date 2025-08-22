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

// let age = 10;
// let welcome;
// if (age < 18) {
//   function welcome() {
// console.log("You are too musch young!!!");
//   }
//   welcome = function () {
// console.log("You are too musch young!!!");
//   };
//   welcome();
//} else {
//   function welcome() {
// console.log("You are enough adult!!!");
//   }
//   welcome = function () {
// console.log("You are enough adult!!!");
//   };
// }
//welcome();

//Arrow function

// const function3 = (par1, par2) => par1 ** par2;
// console.log(function3(5, 6));

//Change global var as param

// let brend = "Stiga";
// let ttBlade = "Donic";

// function changeArg(brend = 'TSP', ttBlade = 'Xiom') {
//   brend = "Butterfly";
//   ttBlade = "DHS";
//   console.log(brend);
//   console.log(ttBlade);
//   return (
// `${brend} + ${ttBlade}`
// );
// }
// console.log(changeArg());
// console.log(brend)
// console.log(ttBlade);

// function add(a, b) {
//   return (a ?? 10) + (b ?? 20);
// }
// console.log(add(0));

//Calculator
// const sum = (a, b) => a + b;
// const sub = (a, b) => a - b;
// const div = (a, b) => a / b;
// const mul = (a, b) => a * b;
//
// const calc = (num1, num2, mathOperation) => {
//   if (Number.isNaN(num1 - num2)) {
// return "Enter number, please! ";
//   }
//   let opration;
//   switch (mathOperation) {
// case "+": {
//   opration = sum;
//   break;
// }
// case "-": {
//   opration = sub;
//   break;
// }
// case "/": {
//   opration = div;
//   break;
// }
// case "*": {
//   opration = mul;
//   break;
// }
// default:
//   console.log("Unknown math ");
//   break;
//   }
//   if (typeof opration === "function") {
// return opration(num1, num2);
//   } else {
// return "Unknown math ";
//   }
// };
//
// const userInput1 = Number(Number(prompt("First number")))
//   ? userInput1
//   : Number(prompt("First number"));
// const userInput2 = Number(prompt("Second number"));
// const mathOp = prompt("Enter math");
// const result = calc(userInput1, userInput2, mathOp);
//
// console.log(result)

// const mul = (a, b) => a * b;
//
// const noPureFunction = (a, b) => {
// a = a * Math.random()
// return a + b;
// }
// console.log(noPureFunction(10, 20));
// console.log(noPureFunction(10, 20));
// console.log(noPureFunction(10, 20));

let c = 10;
const add1 = (d) => (c += d);
console.log(add1(10));
console.log(c);
