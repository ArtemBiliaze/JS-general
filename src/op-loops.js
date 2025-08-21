"use strict";
//Loops 
// While
// let count = 12;

// while(count < 10) {
    // console.log(count);
    // count++;
// }

// do-while
// do {
    // console.log(count);
    // count--;
// } while(count < 10);

//for 
// for (let i = 1; i < 10; i++) {
    //   if ((i === 5)) continue;
//   console.log(`${i * 2}`);
// }

//Multiple table
// outer: for(let i = 1; i < 10; i++){
    // inner: for(let j = 2; j < 10; j++){
        // if(i === 5) continue outer;
        // if(j === 5) continue outer;
        // console.log(`${i} * ${j} = ${i * j}`);
    // }
// }

//Task sum until 100

let num = 90;
let sum = 0;
for(; num <= 100; num++){
    sum += num;
}
console.log(sum)