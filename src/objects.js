"use strict";
const user = {
  firstName: "John",
  lastName: "Doe",
  age: 42,
  login: "j_d",
  email: "j_d@uk.com",
  isMarried: true,
  1: 1,
  2: 2,
  'home address': 'Kyiv'
};
console.log(user);
const person = new Object(user);
// const arr = new Object(Array());
// console.log(arr);
console.log(person)
console.log(user === person)

//CRUD
//Create
user.phone = '+380634761650';
console.log(user)
//Read
//Update
user.age = 21;
console.log(user['home address'])

console.log(user);
//Delete
delete user[1];
console.log(user);