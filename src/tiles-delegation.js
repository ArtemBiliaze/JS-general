"use strict";
// import person, { winRateCalc, user } from "../src/functions.js";
import * as functions from "../src/functions.js";
// import {user} from '../src/functions.js'
//делегування подій
const container = document.getElementById("container");

function random(number) {
  return Math.floor(Math.random() * number);
}

function bgChange() {
  return `rgb(${random(255)}, ${random(255)}, ${random(255)})`;
}

function setBackgraound(e) {
  e.target.style.backgroundColor = bgChange();
}

// container.addEventListener('click', setBackgraound());

//*  Practice with new rate
let winRate;
let looserate;

const winnerInput = document.querySelector("#win");
const looseInput = document.querySelector("#loose");
const newRateSpan = document.querySelector("#new-rate");
const calcBtn = document.querySelector(".btn>button");

looseInput.addEventListener("change", (e) => {
  looserate = Number(e.target.value);
  console.log(looserate);
});

winnerInput.addEventListener("change", (e) => {
  winRate = Number(e.target.value);
  console.log(winRate);
});

function calcNewRate(e) {
    e.preventDefault();
//   const newRate = winRateCalc(winRate, looserate);
  const newRate = functions.winRateCalc(winRate, looserate);

  console.log(newRate);
  newRateSpan.textContent = newRate;
}

calcBtn.addEventListener('click', calcNewRate)
console.log(functions.user)
console.log(functions.default);

// const winRateCalc = (playerWinRate, playerLosRate) => {
//   const diff = playerWinRate - playerLosRate;
//   if (
    // Number.isNaN(diff) ||
    // playerWinRate < 0 ||
    // playerLosRate < 0 ||
    // typeof playerLosRate !== "number" ||
    // typeof playerWinRate !== "number"
//   ) {
    // return NaN;
//   }
//   if (playerWinRate === 0) return playerLosRate;
//   if (playerLosRate === 0) return playerWinRate;
//   if (diff >= 0 && diff <= 2) {
    // playerWinRate += 2;
//   } else if (diff > 2 && diff < 20) {
    // playerWinRate += 1;
//   } else if (playerWinRate < playerLosRate) {
    // playerWinRate = playerWinRate + (Math.abs(diff) + 5) / 3;
//   }
//   return Number(playerWinRate.toFixed(1));
// };


