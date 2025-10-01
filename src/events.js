//*First case to add listener
// function showText() {
//   console.log("Text");
// }

//*Second case to add listener
// const secondPar = document.querySelector("#second-par");
// console.log(secondPar)
// const showDomText = function(){
    // console.log('Dom Text')
// }
// secondPar.onclick = showDomText;

//*Third case to add listener
// ===================================

//*Oбробка подій 
//* 1 спосіб можна навісити тільки одну подію
const btn = document.getElementById("clickBtn");
console.log('btn :>> ', btn)
console.dir(btn)

const clickHandler = function(event){
    console.log('Btn was clicked')
}
btn.onclick = clickHandler;
btn.onclick = null;// кнопка стане не активна

//* 2 спосіб
const loginBtn = document.getElementById("loginBtn");
function LoginBtnHandler(e){
    alert('Login')
}
loginBtn.addEventListener('click', LoginBtnHandler);
loginBtn.removeEventListener('click', LoginBtnHandler);

//*Виводимо ''ClickMe" коли наводимо курсором миші на loginBtn
function mouseMove(e){
    console.log('CleckMe')
}
loginBtn.addEventListener('mouseenter', mouseMove)

//*Додати кнопку та при натисканні на неі виводити 'Hello World'
const pressMeBtn = document.getElementById("PressMeBtn");
function pressMeHandler(){
    console.log('Hello World')
}
pressMeBtn.addEventListener('click', pressMeHandler)