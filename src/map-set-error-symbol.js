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
// class Player {
//   constructor(firstName, lastName, foreHand, backHand, age, rate, city) {
// this.firstName = firstName;
// this.lastName = lastName;
// this.foreHand = foreHand;
// this.backHand = backHand;
// this.age = age;
// this.rate = rate;
// this.city = city;
//   }
// }
//
// const maLong = new Player(
//   "Ma",
//   "Long",
//   "Butterfly Tenegry 19",
//   "Donic Acuda s1",
//   35,
//   40,
//   "Dnipro"
// );
//
// const xuXin = new Player(
//   "Xu",
//   "Xin",
//   "Butterfly Tenegry 05",
//   "Stiga Calibra",
//   30,
//   38,
//   "Kiev"
// );
//
// const kokiNiva = new Player(
//   "Koki",
//   "Niva",
//   "DHS Huricane",
//   "TSP",
//   25,
//   60,
//   "Odessa"
// );
//
// let kouLei = {
//   fuulName: "Kou Lei",
//   age: 30,
//   rate: 85,
// };
//
// const players = [maLong, xuXin, kokiNiva]
// const players = [
//   [maLong, "ButterFly"],
//   [xuXin, "DHS"],
//   [kokiNiva, "Victas"],
//   [kouLei, "Stiga"],
// ];
// const weakMap = new WeakMap(players)
// console.log(weakMap)
// kouLei = null;
// console.log(weakMap);
// console.log(weakMap.get(kokiNiva));
// console.log(weakMap.get(kouLei));
//
//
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

//* Errors handler
//callSomeFunc()

// const callRealFunc = () => 'It \'s real function';
// function tryReturn(a, b){
// try {
//   callRealFunc();
//   callSomeFunc();
//   console.log(`App go on`);
//   return a + b;
// } catch (error) {
//   console.log(`And error has been happend`)
//console.log(error);
//   return error;
// } finally {
//   console.log(`This message will print anyway`);
// }
// }

//console.log(tryReturn(10, 20));

/**
 * try - catch
 * try - finally
 * try - catch - finaly
 */

//*Throw error
class User {
  constructor(userName, userAge) {
const age = parseInt(userAge);
if (Number.isNaN(age)) throw new TypeError(`Age must be a number`);
if (age < 0 || age > 150)
  throw new RangeError(`Age must be betweem 0 and 150`);
this.name = userName;
this.age = age;
  }
  printProps() {
return `Name is ${this.name}, age is ${this.age}`;
  }
}

// try {
//   const jhon = new User("Jhon", -10);
//   console.log(jhon.printProps());
// } catch (error) {
//   console.log(error.name);
//   console.log(error.message);
// }
//

//* Create own Error object

// class UserError extends Error {
//   constructor(value, options, ...params) {
// super(...params);
// this.name = "userError";
// this.argument = value;
// this.cause = options.cause ?? "Common error";
//   }
// }
//
// class User {
//   constructor(userName, userAge) {
// const age = parseInt(userAge);
 // if (Number.isNaN(age)) throw new UserError(userAge, {cause: 'Unexpected value'}, `Age must be a number`);
// if (age < 0 || age > 150)
//   throw new UserError(userAge,`Age must be betweem 0 and 150`);
// this.name = userName;
// this.age = age;
//   }
//   printProps() {
// return `Name is ${this.name}, age is ${this.age}`;
//   }
// }
// try {
// const bill = new User('Bill', 40)
// const harri = new User("Harri", 'ghh');
// console.log(bill.printProps())
// console.log(harri.printProps());
// } catch (error) {
// if(error instanceof UserError){
// console.log(`Error type User. Incorrect value ${error.message}`)
// console.log(`Error cause is ${error.cause}`);
// } else {
// console.log(error.message)
// }
// }

//* Symbol

const symb1 = Symbol("UserId");
const symb2 = Symbol("UserId");
console.log(symb1 === symb2);// false

const symb3 = Symbol.for("UserId");
const symb4 = Symbol.for("UserId");
console.log('--------------------------')
console.log(symb3 === symb4); true
console.log(Symbol.keyFor(symb4));
console.log(Symbol.keyFor(symb1));

//* Як ключи в об'єкті
const mySuperSecretPassword = Symbol("mySuperSecretPassword");
const myObj = {
  fullName: "Bill",
}
myObj[mySuperSecretPassword] = "password - qwerty";
for (const key in myObj) {
  console.log(`${key} = ${myObj[key]}`);
}
// symbol для генерації унікальних значень
const THEMES = {
  LIGHT: Symbol('light'),
  DARK: Symbol('dark'),
};

const theme = THEMES.LIGHT;

switch (theme) {
  case THEMES.DARK:
    console.log('THEMES.DARK :>> ', THEMES.DARK);
    break;
  case THEMES.LIGHT:
    console.log('THEMES.LIGHT :>> ', THEMES.LIGHT);
    break;
  default:
    console.log(' unexpected value ');
}
// console.log(Object.keys(myObj));
// console.log(Object.getOwnPropertyNames(myObj));
// console.log(myObj[mySuperSecretPassword]);
// console.log(myObj);

//* Symbol[Iterator](стандартній паттерн програмування)
//* ітератор - спосіб перебирання елементів коллекціі (for ... of)
//* перебирати можна ті обьекти в яких є Symbol[Iterator] 
// *  деструктуризація коллекцій (для об'єктів вийняток) 

//* spread + rest оператор
const arr = [1,2,3]
const arrCopy = [...arr]// для тих коллекцій яки ітерова
//* (для об'єктів вийняток) 

function sum(){
    console.log('arguments: >>', arguments)
    const arrFromArg = [...arguments]
    console.log(arrFromArg)
    return arrFromArg.reduce((acc, item)=> acc + item)
}
console.log(sum(1,2,3,4,5,6))

// передача елементів массиву в функцію
const arr1 = [1,2,3,4,5,6,7]
console.log(sum(...arr1));

//злиття обьєктів разом
const user1 = {fname: 'Ivo', lname: 'Ivovych'}
const user2 = { isMale: true, age: 30 };
let user3 = {...user1, ...user2}
console.log(user3)
const newName = 'Ivonga'; 
user3 = {...user3, fname: newName}
// {
//   age: 20,
//   firstName: "Ivo",
//   isMale: true,
//   lastName: "Ivovych",
//   firstName: newName
// }
console.log(user3);

const users = [
  { id: 1, name: "Test1", age: 20, tel: "+380123456789" },
  { id: 2, name: "Test2", age: 30, tel: "+380123456788" },
  { id: 3, name: "Test3", age: 40, tel: "+380123456787" },
  { id: 4, name: "Test4", age: 50, tel: "+380123456786" },
];
user = { id: 2, tel: "+380223456788" };
const foundIndex = users.findIndex((u) => u.id === user.id);

// users[foundIndex]=user
users[foundIndex] = { ...users[foundIndex], ...user };

// Ex. отримання набору опцій з користувацьких та дефолтних

function sendData(data, option) {
  const defaultOption = { host: "localhost", port: 5000 };
  const resultOption = { ...defaultOption, ...option };
  // {
  //   port: 5000 ,
  //   host: 'localhost',
  //   port: 5005
  // }

  // запит з даними data на host port
}
sendData({ id: 2, tel: "+380223456788" }, { port: 5005 });
// 4 Array.from() - створює масив з псевдомасива або ітерованої колекції

//
const user = {
  fname: "Jhon",
  lname: "Doe",
  age: 30,
  email: "j-doe@gamil.com",
  phone: "+380(066)-123-45-67",
};
function iterFunction() {
  const arrEntries = Object.entries(this);
  let current = 0;
  let last = arrEntries.length;
  return {
    next() {
      if (current < last) {
        return {
          done: false,
          value: arrEntries[current++],
        };
      }
      return {
        done : true,
      }
    },
  };
}
user[Symbol.iterator] = iterFunction;
const props = [...user]
console.log(props)