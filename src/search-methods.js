"use strict";

//let a;
//*forEach()
const arr1 = [1, 2, 3, 4, 7, 9, 11];
//console.log(arr1)
//arr1.forEach((el, index, arr) => arr1[index] = el * 5);
//console.log(arr1);
//* Own implementation of forEach
function myForEach(arr, callback, thisArg) {
  for (let i = 0; i < arr.length; i++) {
    callback.call(thisArg, arr[i], i, arr);
  }
}
myForEach(arr1, (el) => {
  console.log(el);
});

//*find

const arr2 = ["Donic", "TSP", "DHS", "Stiga"];
//console.log(arr2.findIndex(el => el === 'DHSs'))
//console.log(arr1.findLastIndex((el) => el % 2 === 0));

//*map
const strIntArr = ["1", "5", "10"];
//console.log(strIntArr);
const parseToInt = (el) => Number(el);
const intArr = strIntArr.map(parseToInt);
//console.log(intArr);
//*Own implementation of map
function myMap(arr, callback, thisArg) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(callback.apply(thisArg, [arr[i], i, arr]));
  }
  return result;
}
//console.log(myMap(strIntArr, parseToInt));

//* Some - Every

const arr3 = [3, 11, 15];
//console.log(arr3.some(el => el % 2 !== 0))
//console.log(arr3.every((el) => el % 2 === 0));

//*Own implementation of some

const mySome = (arr, callback, thisArg) => {
  for (let i = 0; i < arr.length; i++) {
    if (callback.call(thisArg, arr[i], i, arr)) {
      return true;
    }
  }
  return false;
};
//console.log(mySome(arr3, (el) => el % 2 !== 0));

//*Own implementation of every
const myEvery = (arr, callback, thisArg) => {
  for (let i = 0; i < arr.length; i++) {
    if (!callback.apply(thisArg, [arr[i], i, arr])) {
      return false;
    }
  }
  return true;
};
const arr4 = [3, 11, 10];
//console.log(arr4.every((el) => el % 2 !== 0));
//console.log(myEvery(arr4, (el) => el % 2 !== 0));

//*Filter
const arr5 = [3, 11, 10, 11, 12, 13, 15, 2345, 5432];
const arr6 = ["Donic", "TSP", "DHS", "Stiga"];

const doe = {
  fullNAme: "John Doe",
  role: "moderator",
};
const smith = {
  fullNAme: "Jane Smith",
  role: "admin",
};
const persons = [doe, smith];
//console.log(arr5.filter((el) => el > 13));
//console.log(arr6.filter((el) => el[0] === "D"));
//console.log(persons.filter((el) => el.role === "admin"));

//*Own implementation of filter
function myFilter(arr, callback, thisArg) {
  const res = [];
  for (let i = 0; i < arr.length; i++) {
    if (callback.call(thisArg, arr[i], i, arr)) {
      res.push(arr[i]);
    }
  }
  return res;
}

//* Reduce and ReduceRight

const emptyArr = [1];
//console.log(emptyArr.reduce((a, b) => a + b));

const freinds = [
  { name: "Anna", books: ["Bible", "Harry Potter"], age: 21 },
  { name: "Bob", books: ["War and peace", "Romeo and Juliet"], age: 26 },
  { name: "Alice", books: ["The Lord of the Rings", "The Shining"], age: 18 },
];

const allBooks = freinds.reduce((prev, curr) => [...prev, ...curr.books], []);
//console.log(allBooks);

//*Own implementation of freduce

const myReduce = (arr, callback, starValue) => {
  let result;
  if (starValue) {
    result = starValue;
    for (let i = 0; i < arr.length; i++) {
      result = callback(result, arr[i], i, arr);
    }
  } else {
    result = arr[0];
    for (let i = 0; i < arr.length - 1; i++) {
      result = callback(result, arr[i + 1], i, arr);
    }
  }
  return result;
};
const arrArr = [
  [1, 2],
  [3, 4],
  [5, 6],
];
console.log(myReduce(arrArr, (a, b) => a.concat(b)));

const myReduceRight = (arr, callback, starValue) => {
  let result;
  if (starValue) {
    result = starValue;
    for (let i = arr.length - 1; i > 0; i--) {
      result = callback(result, arr[i], i, arr);
    }
  } else {
    result = arr[arr.length - 1];
    for (let i = arr.length - 1; i > 0; i--) {
      result = callback(result, arr[i - 1], i, arr);
    }
  }
  return result;
};

console.log(myReduceRight(arrArr, (a, b) => a.concat(b)));
