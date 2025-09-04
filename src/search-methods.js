"use strict";

//let a;
//*forEach()
const arr1 = [1,2, 3, 4, 7, 9, 11]
//console.log(arr1)
//arr1.forEach((el, index, arr) => arr1[index] = el * 5);
//console.log(arr1);
//* Own implementation of forEach
function myForEach (arr, callback, thisArg) {
    for(let i = 0; i < arr.length; i++){
        callback.call(thisArg, arr[i], i, arr);
    }
}
myForEach(arr1, (el) => {console.log(el)})

//*find

const arr2 = ['Donic', 'TSP', 'DHS', 'Stiga']
//console.log(arr2.findIndex(el => el === 'DHSs'))
//console.log(arr1.findLastIndex((el) => el % 2 === 0));

//*map
const strIntArr = ['1', '5', '10']
//console.log(strIntArr);
const parseToInt = (el) => Number(el);
const intArr = strIntArr.map(parseToInt);
//console.log(intArr)
//*Own implementation of map
function myMap(arr, callback, thisArg) {
    const result = [];
    for(let i = 0; i < arr.length; i++) {
        result.push(callback.apply(thisArg, [arr[i], i, arr]));
    }
    return result;
}
console.log(myMap(strIntArr, parseToInt));