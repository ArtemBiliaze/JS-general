"use strict";

function MyArray(...args) {
  this.length = 0;
  //   this.push = function (item) {
  // this[this.length] = item;
  // return ++this.length;
  //   };
  for (let i = 0; i < args.length; i++) {
    this.push(args[i]);
  }
}
MyArray.isMyArray = function (obj) {
  return obj instanceof MyArray;
};

MyArray.prototype = new MyArrayProto();

const myArr = new MyArray(10);
const myArr1 = new MyArray(100, 500, 700, 900, 1000);
const myArrArr = new MyArray([2, 3], [4, [5, 6, [7, 8, [9, 10, [11, 12]]]]]);


const arr = [20, 30];
const arr1 = [];

console.log(arr.push === arr1.push);
console.log(myArr.push === myArr1.push);

console.log(myArr);
console.log(myArr1.pop());
console.log(myArr1.map((el) => el * 2));
console.log(MyArray.isMyArray(myArr));
console.log(MyArray.isMyArray(arr));

console.dir(MyArray);

function MyArrayProto() {
  this.push = function () {
    if (arguments) {
      for (let i = 0; i < arguments.length; i++) {
        this[this.length++] = arguments[i];
      }
    }
    return this.length;
  };
  this.pop = function () {
    if (this.length === 0) {
      return;
    }
    const lastItem = this[this.length - 1];
    delete this[--this.length];
    return lastItem;
  };
  this.forEach = function (callback) {
    for (let i = 0; i < this.length; i++) {
      callback(this[i], i, this);
    }
  };
  this.some = function (callback) {
    for (let i = 0; i < this.length; i++) {
      if (callback(this[i], i, this)) {
        return true;
      }
    }
    return false;
  };
  this.every = function (callback) {
    for (let i = 0; i < this.length; i++) {
      if (!callback(this[i], i, this)) {
        return false;
      }
    }
    return true;
  };
  this.map = function (callback) {
    const result = new MyArray();
    for (let i = 0; i < this.length; i++) {
      result.push(callback(this[i], i, this));
    }
    return result;
  };
  this.concat = function (...args) {
    const result = new MyArray();
    this.forEach((el) => {
      result.push(el);
    });
    for (let i = 0; i < args.length; i++) {
      if (Array.isArray(args[i])) {
        result.push(...args[i]);
      } else if (MyArray.isMyArray(args[i])) {
        for (let j = 0; j < args[i].length; j++) {
          result.push(args[i][j]);
        }
      } else {
        result.push(args[i]);
      }
    }
    return result;
  };
  this.reverse = function (callback) {
    const lehgthMinusOne = this.length - 1;
    //let temp;
    for (let i = 0; i < Math.floor(this.length / 2); i++) {
      // temp = this[i];
      // this[i] = this[lehgthMinusOne - i];
      // this[lehgthMinusOne - i] = temp;
      [this[i], this[lehgthMinusOne - i]] = [this[lehgthMinusOne - i], this[i]];
    }
    return this;
  };
}
console.log(myArr1);
console.log(myArr1.reverse());
//console.log(myArr.concat([1, 3], true, myArr1));

//*Destructure
let a = 10;
let b = 100;
[a, b] = [b, a];
console.log(a);
console.log(b);

const person = ["John", "Doe"];
let [firstName, lastName] = person;
console.log(firstName);
console.log(lastName);

const countryArr = ["Ukraine", "Kiev", 1000, 200];
const info = {};
[info.country, info.capital, , info.area] = countryArr;
const [country, capital, ...rest] = countryArr;
console.log(country);
console.log(capital);
console.log(rest);
console.log(info);
info.region = ["Dnipro", "Zapp", "Odessa"];
let {
  country: countr = "usa",
  capital: capi = "washington",
  area,
  region: [dnipro, zapp, odessa],
} = info;
console.log(countr);
console.log(capi);
// console.log(dnipro)
