const matrix = [
  [1, 2, 3, 4],
  [5, 18, 0, 12],
  [3, 5, 12, 5],
  [28, 9, 2, 34],
];

const maxNumArrFromMatrix = matrix
  .map((row) => Math.max(...row))
  .sort((a, b) => a - b);

const maxNumArrFromMatrix1 = matrix
  .map((arr) => Math.max.apply(null, arr))
  .sort((a, b) => a - b);
// console.log(maxNumArrFromMatrix);
// console.log(maxNumArrFromMatrix1);

class Person {
  constructor(name = "Djon", age = 30, salary = 1000) {
    (this.name = name), (this.age = age), (this.salary = `${salary}$`);
  }
}

const jhon = new Person();
const jane = new Person("Jane", 25, 2000);
const bill = new Person("Bill", 40, 3000);

const arrPersons = [jhon, jane, bill];
const prop = 'salary'

function definiteProps(array, prop) {
    array.forEach(person => console.log(`${person.name} - ${person[prop]}`))
}
definiteProps(arrPersons, prop)

const str1 = ' Donic Syiga DHS'

function removeGap(str) {
    return str.split(' ').join('')
}
function removeGap1(str) {
   const regexp = /\s/g
   return str.replace(regexp, '')
}

console.log(removeGap(str1))
console.log(removeGap1(str1));
