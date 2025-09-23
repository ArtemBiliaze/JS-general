//const str = 'Donic'
// const timo = {
// fname: 'Timo',
// lname: 'Boll',
// age: 38,
// brand: 'Donic'
// }
// const map = new Map(Object.entries(timo));
// console.log(map)
//
// const mapEntries = map.entries()
// console.log(mapEntries)
// const mapArray = Array.from(mapEntries)
// console.log(mapArray)
//console.log(Array.from(str));
// console.log(map.get('lname'))
// console.log(map.has("lname"));
// console.log(map.delete("name"));
//console.log(map.delete("brand"));
// console.log(map.set('country', 'German'))
// console.log(map.set(timo, "Rate = 12000"));
// console.log(map);
//
// for (const element of map) {
// console.log(element)
// }
//
//* groupBy method
//* WeakMap
class Player {
  constructor(firstName, lastName, foreHand, backHand, age, rate, city) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.foreHand = foreHand;
    this.backHand = backHand;
    this.age = age;
    this.rate = rate;
    this.city = city;
  }
}

const maLong = new Player(
  "Ma",
  "Long",
  "Butterfly Tenegry 19",
  "Donic Acuda s1",
  35,
  40,
  "Dnipro"
);

const xuXin = new Player(
  "Xu",
  "Xin",
  "Butterfly Tenegry 05",
  "Stiga Calibra",
  30,
  38,
  "Kiev"
);

const kokiNiva = new Player(
  "Koki",
  "Niva",
  "DHS Huricane",
  "TSP",
  25,
  60,
  "Odessa"
);

let kouLei = {
  fuulName: "Kou Lei",
  age: 30,
  rate: 85,
};

// const players = [maLong, xuXin, kokiNiva]
const players = [
  [maLong, "ButterFly"],
  [xuXin, "DHS"],
  [kokiNiva, "Victas"],
  [kouLei, "Stiga"],
];
const weakMap = new WeakMap(players)
console.log(weakMap)
kouLei = null;
console.log(weakMap);
console.log(weakMap.get(kokiNiva));
console.log(weakMap.get(kouLei));


// const master = { master: true };
// const candidat = { master: false };
// const res1 = Map.groupBy(players, ({ rate }) =>
//   rate < 60 ? candidat : master
// );
// console.log(res1);

//* SET
// const str = 'donic'
// const setStr = new Set(str)
// console.log(setStr)
//
// const arr1 = [1,2,3,3,4,3,5,6,68,3,5,9,]
// const setNum = new Set(arr1)
// setNum.add(NaN)
// setNum.add({})
// console.log(setNum)
// console.log(setNum.values());
// console.log(setNum.keys());
// console.log(setNum.entries());
//
// const arrUniq = Array.from(setNum)
// console.log(arrUniq)
