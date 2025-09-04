"use strict";

// let title = 'MS';
// const sportsmen = {
// [title]: 'MS'
// }
// console.log(sportsmen)

// function setTitle(rate) {
//   let title;
//   let address = 'Ukraine';
//   if (rate >= 60) {
    // title = "MS";
//   } else if (rate >= 40) {
    // title = "KMS";
//   } else {
    // title = "ordinary sportsmen";
//   }
//   const sportsmen = {
    //  title,
    //  address,
//   };
//   return sportsmen;
// }
// console.log(setTitle(60))

// const user = {
    // name: 'John',
    // say: function(){
        // return 'Hello Everybody!'
    // }
    // say(){
        // return "Hello Everybody!";
    //}
// }
// user.say = function(){
    // return "Hello Everybody!";
// }
// console.log(user.say())

//*Car obj
// let color = 'green'
// const car = {
//   brand: "BMW",
//   model: "X8",
//   "year 0f release": 2026,
//   transmition: "avtomatic",
//   isWell: true,
//   color,
//   run(driver) {
    // return `Run and drive - ${driver} on ${this.brend} - ${this.model}!`;
//   },
//   go: (driver) => {
    // return `Run and drive - ${driver} on ${this.brend} - ${this.model}!`;
//   },
// };
//console.log(car);
// console.log(car.run('Artem'))
// console.log(car.go("Artem"));
// console.log(car.fly("Artem"));
// console.log('color' in car)
// 
//for ... in
// for(let key in car){
    // if(typeof car[key] !== 'function'){
        // console.log(`${key} : ${car[key]}`)
    // }
// }

// const car2 = {
    // brend: 'BMW',
    // model: 'X8',
    // 'year 0f release': 2026,
    // transmition: 'avtomatic',
    // isWell: true,
    // color,
    // run(driver){
        // return `Run and drive - ${driver}!`;
    // },
// }

// const car3 = car;
// console.log(car === car2)
// console.log(car === car3);
//console.log(car2)
// const emptyObj = {}
// const checkEmpty = (obj) => Object.keys(obj).length === 0;
// console.log(checkEmpty(car2));
// console.log(checkEmpty(emptyObj));

//*This
// const desctop = {
    // brand: 'Intel',
// }
// const laptop ={
    // brand: 'Dell',
// }
// function showBrend(){
    // return this.brand
// }
// 
// function func(){
    // return this;
// }
// 
// const arrowFunc = () => this;
// const bindArrow = func.bind(laptop)
// laptop.show = showBrend;
// desctop.show = showBrend;
// console.log(bindArrow())
// console.log(func())
// console.log(arrowFunc());
// console.log(laptop.show());
// console.log(desctop.show.call(car))
// console.log(desctop.show.apply(car));
// 
// const bindShow = laptop.show.bind(car)
// console.log(bindShow())

//*Constructor

// function Car(brand, model, transmition = 'auto', color = "black") {
//   this.brand = brand;
//   this.model = model;
//   this.transmition = transmition;
//   this.color = color;
//   this.run = function () {
    // return `Run and drive - on ${this.brand} - ${this.model}!`;
//   };
// }

// const bmw = new Car('Bmd', 'x5', 'auto', 'black');
// const toyota = new Car('Toyota', 'Camry')
// console.log(bmw)
// console.log(toyota);
// bmw.maxSpeed = 240;
// console.log(Object.getOwnPropertyDescriptor(bmw, 'color'));
// console.log(Object.getOwnPropertyDescriptors(bmw, "color"));
// Object.defineProperty(toyota, 'minSpeed', {
    // value: 0,
    // enumerable: true,
    // writable: true,
    // configurable: true
// })
// Object.freeze(toyota)
// console.log(Object.getOwnPropertyDescriptors(toyota));

//Object.preventExtensions(bmw);
// Object.defineProperties(bmw, {
    // year: {
        // value: 1985,
        // writable: true,
        // enumerable: true,
    // },
    // maxSpeed: {
        // value: 350,
    // }
// })
// console.log(bmw)
// console.log(Object.getOwnPropertyDescriptor(bmw, "year"));
// 
//console.log(toyota.minSpeed = 10);
//delete toyota.minSpeed;

// for (const keys in toyota){
    // console.log(keys)
// }
// 
// const extendObj = {
    // maxSpeed: 350,
    // year: 2000,
// }
// const newBmw = Object.assign({}, bmw, extendObj);
// console.log(newBmw)
// const ObjProto = Object.create(Array, {
//   num: {
    // value: 20,
    // enumerable: true,
    // writable: true,
//   },
//   string: {
    // value: 'str',
    // enumerable: true,
    // writable: true,
//   },
//});

//console.log(ObjProto)
// =====================================
// const arr = []
// console.log(Array.isArray(bmw))
// console.log(Array.isArray(arr));
// 

//Multiple price

// const price = {
    // tea: 50,
    // coffe: 100,
    // milk: 50,
    // onion: 10,
    // waiter: 'Jhon',
    // isPaid: false,
// }
// 
// for(let key in price){
    // console.log(`${key} - ${price[key]}`);
// }
// 
// function multPrice (bill){
    // for(let key in bill){
        // if(typeof bill[key] === 'number'){
            // bill[key] *= 2;
        // }
    // }
// }
// 
// multPrice(price)
// for (let key in price) {
//   console.log(`${key} - ${price[key]}`);
// }

//* Math
//console.log(Math.random() * 10)

// function getRandomRange(min, max){
    // return Math.floor(Math.random() * (max - min) + min);
// }
// console.log(getRandomRange(10, 80));

//*Number
console.log((123456778890945837261514).toExponential())

//*Date 
const date = new Date();
console.log(date)
console.log(date.toDateString());
console.log(date.toISOString());
console.log(date.toLocaleDateString());
console.log(date.getDay());
console.log(Date.now());


//*String
let sams = ' Samsung'
let gap = ' '
let nokia = 'Nokia '

let together = sams.concat(gap, nokia)
console.log(sams.length)
console.log(sams.charAt(5))
console.log(sams.charCodeAt(5));
console.log('----------------------------');
console.log(together)
console.log(together.includes('s', 5));
console.log(together.indexOf(' ', 100)); //вернет длинну строки
console.log(together.lastIndexOf('a'));
console.log(nokia.repeat(3));
console.log(nokia.padEnd(20, '/'));
console.log("----------------------------");
console.log(together.slice(2, 5));
console.log(together.split(' '));
console.log(together.trim().split(' '));

