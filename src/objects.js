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

// function Car(brand, model, transmition, color = "black") {
//   this.brand = brand;
//   this.model = model;
//   this.transmition = transmition;
//   this.color = color;
//   this.run = function () {
    // return `Run and drive - on ${this.brand} - ${this.model}!`;
//   };
// }

// const bmw = new Car('Bmd', 'x5', 'auto');
// console.log(bmw)
// 
// const arr = []
// console.log(Array.isArray(bmw))
// console.log(Array.isArray(arr));
// 

//Multiple price

const price = {
    tea: 50,
    coffe: 100,
    milk: 50,
    onion: 10,
    waiter: 'Jhon',
    isPaid: false,
}

for(let key in price){
    console.log(`${key} - ${price[key]}`);
}

function multPrice (bill){
    for(let key in bill){
        if(typeof bill[key] === 'number'){
            bill[key] *= 2;
        }
    }
}

multPrice(price)
for (let key in price) {
  console.log(`${key} - ${price[key]}`);
}