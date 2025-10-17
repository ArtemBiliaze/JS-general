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

// let c = 10;
// const add1 = (d) => (c += d);
// console.log(add1(10));
// console.log(c);
//

//Stack
// debugger
// function greet(person) {
// console.log(`Hello ${person}`)
// }
// greet('Jhon')
// console.log('Bye-bye')

//Mzximum
// debugger
// function chicken() {
//   return egg();
// }
// function egg() {
//   return chicken();
// }

//console.log(chicken())

//*single responsibility
// const showSomething = (str) => {
//console.log(`${str} + smth`)
//
// function aaa() {
//   let bb = "bb";
//   console.log(str)
// }
//  return `${str} + smth`;
// };

// showSomething('stiga')
// console.log(showSomething("stiga"));
//
//*Documentation JSDoc
// /**
//  *
//  * @param {number} ballAmount
//  * @param {number} wall
//  * @param {number} diameter
//  * @returns {number} - amount of  volumes
// */
// function getVolumes(ballAmount, wall, diameter){
// let result = 0;
// for(let i =1; i <= ballAmount; i++){
// let innerDiameter = diameter + 2 * wall * (i-2);
// let volume = Math.PI * innerDiameter ** 3 /6;
// result += volume;
// }
// return result.toFixed(5);
// }
// getVolumes(12, 0.01, 0.5)
//
// let constFunction = new Function(['arg1', 'arg1', 'return arg1 + arg2']);
//
//

// * Counter
// let count = 0;
// function counter(){
// return ++count;
// }
//
// console.log(counter())
// console.log(counter());
//
/**
 * let a;
 * lexEnv = {
 *        envRecord: {
 *             a: undefined,
 *             this  
 *             }
 *         link => outerEnv
 * }
 * 
//  */ function counter() {
  // let count = 0;
  // return function(){
  // count++;
  // return count;
  // };
}

//  const counter1 = counter();
//   const counter2 = counter();
//  console.log(counter1())
//   console.log(counter1());
//    console.log(counter1());
// console.log(counter2());
// console.log(counter2());
// console.log(counter2());
// console.log(counter2());

//* Recursion
//* Fibonacci
//1, 1, 2, 3, 5, 8, 13
// Iterration
// function fib(n) {
//   let fib1 = 1;
//   let fib2 = 1;
//   for (let i = 3; i <= n; i++) {
    // const fibNext = fib1 + fib2;
    // fib1 = fib2;
    // fib2 = fibNext;
//   }
//   return fib2;
// }
// console.log(fib(6));

//Fib recursion
// function fibonacci(position){
//    return position < 3 ? 1 : fibonacci(position - 1) + fibonacci(position - 2);
// }
// console.log(fibonacci(10))

//* Send email
//
// function sendEmail(emailAddress){
    // console.log(`sending email to ${emailAddress}`);
// }

//*iteration

//*Recursion

// function sum(n) {
    // return n === 0  ? 0 : n + sum(n - 1);
// }
// console.log(sum(7000))

export const winRateCalc = (playerWinRate, playerLosRate) => {
  const diff = playerWinRate - playerLosRate;
  if (
    Number.isNaN(diff) ||
    playerWinRate < 0 ||
    playerLosRate < 0 ||
    typeof playerLosRate !== "number" ||
    typeof playerWinRate !== "number"
  ) {
    return NaN;
  }
  if (playerWinRate === 0) return playerLosRate;
  if (playerLosRate === 0) return playerWinRate;
  if (diff >= 0 && diff <= 2) {
    playerWinRate += 2;
  } else if (diff > 2 && diff < 20) {
    playerWinRate += 1;
  } else if (playerWinRate < playerLosRate) {
    playerWinRate = playerWinRate + (Math.abs(diff) + 5) / 3;
  }
  return Number(playerWinRate.toFixed(1));
};

export const user = {
    fname: 'Artem',
    lname: 'Biliaze',
    age: 42,
}

const person = {
  fname: "Djon",
  lname: "Smith",
  age: 42,
};

export default person;