// __proto__ prototype
const animal = {
  type: "common",
  limbAmount: 4,
  move() {
    console.log("I can move");
  },
  eat() {
    console.log("I can eat");
  },
};

const mammal = {
  type: "mammal",
  eat() {
    console.log("I  ate milk");
  },
};

const cat = {
  name: "cat",
  maxWeight: 30,
  maxAge: 20,
  move() {
    console.log("I can run");
  },
};

mammal.__proto__ = animal;
cat.__proto__ = mammal;
console.log(mammal.limbAmount)
cat.eat()

const marusia = Object.create(cat, {
    name: {
        value: 'Marusia',
        enumerable: true,
    }
})

console.log(marusia)
// cat.type cat.__proto__mammal__animal__proto__Object

const myArr = [10]
const a = 110
console.log(myArr.valueOf())
console.log(a.valueOf());
