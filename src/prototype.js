'use strict'

// function Country(title = 'Ukraine', capital="Kiev", ) {
    // this.title = title;
    // this.capital = capital;
    // this.getInfo = function(){
        // return `Capital is ${this.capital}`
    // }
// }
// Country.prototype.getInfo = function () {
//   return `Capital is ${this.capital}`;
// };
// 
// const ukraine = new Country();
// const usa = new Country('USA', 'Washington')
// 
// console.log(ukraine.getInfo())
// console.log(usa.getInfo());
// console.log(usa.getInfo === ukraine.getInfo);
// console.log(ukraine)
// console.log(usa instanceof Country)

//*Arguments - Spread- Rest

function someFunc (a) {
    return arguments;
}

const funcExp = function (a) {
    // const arr = Array.from(arguments);
    // arr.forEach(el => console.log(el))
  return arguments;
};

const arrowFunc = (a, ...args) => args;

console.dir(someFunc)
console.dir(funcExp);
console.dir(arrowFunc);

console.log(someFunc(1, 3, true))
console.log(funcExp(1, 3, true));
const arrArgs = arrowFunc(1, 3, true);
console.log(arrArgs);



