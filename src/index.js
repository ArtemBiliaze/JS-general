"use strict";

// let strNum = '123 $';
//
// function get(){
// return 1;
// }

// console.log(parseInt(strNum))
// console.log(Number(strNum));
//
// console.log(String(get));
// console.log(String(Object));
// console.log(Boolean(Object));

// console.log(NaN ** 0);

// console.log('234' - 10)
// console.log("234" + 10);
// console.log(true + false);

// alert('hi')
// console.log(confirm("Are you redy"));
// console.log(Number(prompt("Enter number")));

//*Conditions
let cret = 1000;
let rating = 1100;
// if (rating > cret) {
// console.log("Is so high rating ")
// } else  if (rating < cret) {
//   console.log("Is so low rating ");
// } else {
//   console.log("it is equal");
// }

// *SWITH
//
// let variant = 0;
// let result = typeof variant;

// switch (result) {
//   case "string":
// console.log(`${variant} is a string`);
// break;
//   case "number":
// console.log(`${variant} is a number`);
// break;
//   case "boolean":
// console.log(`${variant} is a boolean`);
// break;
//   case "object":
// console.log(`${variant} is a object`);
// break;
//   default: console.log(`${variant} is a unknown`);
// break;
//

//Switch with multiply case
//birds: sparrow, hawk, falcon, eagle, owl
//fishes: salmon, pike, carp, crucian, shark, tuna
//mammalia: dog, cat, whale, horse, human

let creature = "pike";

switch (creature) {
  case "sparrow":
  case " hawk":
  case " falcon":
  case "eagle":
  case "owl":
    console.log("It is a bird");
    break;
  case "salmon":
  case "pike":
  case "carp":
  case "crucian":
  case "shark":
  case "tuna":
    console.log("It is a fish");
    break;
  case "dog":
  case "cat":
  case "whale":
  case "horse":
  case "human":
    console.log("It is a mammalia");
    break;
  default:
    console.log("It is a unknown");
    break;
}
