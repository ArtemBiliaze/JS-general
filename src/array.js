"use strict";

const arr1 = [10, 20];
const numObj = {
  0: 0,
  1: 1,
  2: 2,
};
const fruits = [
  "apple",
  "orange",
  "pear",
  "peach",
  "pineapple",
  "plum",
  "pineapple",
];
fruits[2] = 'mango'
console.log(fruits)
console.log(fruits.concat(arr1, () => {}, {}, NaN))
console.log(fruits[3])
console.log(fruits.at(3));

const arrOf = Array.of(10);
console.log(arrOf)


// console.log(arr1);
// console.log(numObj);
// const arrString = new Array("Stiga", "DHS");
// console.log(arrString);
// 
//* Create
// arr1[arr1.length] = 50;
// console.log(arr1);
//* Read
//console.log(arr1[1]);
//*update
arr1[2] = 70;
//console.log(arr1)

const arrMulti = [1, [2, 3], [4, 5, [6, 7]]]
console.log(arrMulti)
console.log(arrMulti.flat(2))
console.log(fruits.join(' '));
//console.log(fruits.reverse());
console.log(fruits.includes("apple"));
console.log(fruits.indexOf("pineapple"));
console.log(fruits.lastIndexOf("pineapple"));
//console.log(arr1.join());

const subFruits = fruits.slice(1, 5)
console.log(subFruits);

const numbArr = [12,23,38,100,40, 1000]
console.log(fruits.sort())
console.log(numbArr.sort((a, b) => a - b));
console.log(fruits.splice(2, 0, 'blueberry'));
console.log(fruits)

console.log(numbArr.with(2, 500))

// * Practice
const str1 = 'Montenegro'
const str2 = 'Аргентина манит негра'
const sep = ' ';
const reversedLine = str => {
    const sep = '';
    const strWiththoutGaps = str.toLowerCase().replaceAll(' ', sep);
    console.log(strWiththoutGaps);
}
reversedLine(str2)
// const reversedStr = (str, sep) => str.split(sep).reverse().join(sep);
// console.log(reversedStr(str2, sep))