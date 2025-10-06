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
// const btn = document.getElementById("clickBtn");
// console.log('btn :>> ', btn)
// console.dir(btn)
// 
// const clickHandler = function(event){
    // console.log('Btn was clicked')
// }
// btn.onclick = clickHandler;
// btn.onclick = null;// кнопка стане не активна

//* 2 спосіб
// const loginBtn = document.getElementById("loginBtn");
// function LoginBtnHandler(e){
    // alert('Login')
// }
// loginBtn.addEventListener('click', LoginBtnHandler);
// loginBtn.removeEventListener('click', LoginBtnHandler);

//*Виводимо ''ClickMe" коли наводимо курсором миші на loginBtn
// function mouseMove(e){
    // console.log('CleckMe')
// }
// loginBtn.addEventListener('mouseenter', mouseMove)
// 
//*Додати кнопку та при натисканні на неі виводити 'Hello World'
// const pressMeBtn = document.getElementById("PressMeBtn");
// function pressMeHandler(){
    // console.log('Hello World')
// }
// pressMeBtn.addEventListener('click', pressMeHandler)
// 
// *Атрибути 
// через властивості
const p1 = document.querySelector('#p1')
console.dir(p1)
//атрибути елементів - властивості відповфдних об'єктів
console.log('p1 - ', p1.title)
console.log("p1 - ", p1.id);

p1.title = 'New Title'
//булевскі атрибути
// p1.hidden = true;
p1.style.color = 'red'
p1.style.backgroundColor = 'orange'

// Через методи
const p2 = document.querySelector('#p2')
p2.setAttribute('title', 'Title of p2')// <p id="p2" title="Title of p2"
p2.setAttribute("style", "font-size: 20px; color: blue"); // style="font-size: 10px; color: yellow;"
//p2.setAttribute('hidden', 'hidden') //<p hidden ...

console.log(p2.getAttribute('style'))

//Задати для body колір тла на вибір
// const body = document.querySelector('body')
// body.setAttribute('style', 'background: grey')
document.body.setAttribute("style", "background: gold");

// зміна контенту в єлементі
p2.textContent = 'New content'

//Задати атрибут зображення по обєкту
const imgAttr = {
    src: "/assets/images/startpage.png",
    alt: 'start'
}

const imgEl = document.querySelector('img')
imgEl.src = imgAttr.src;
imgEl.alt = imgAttr.alt
imgEl.setAttribute('width', '400');
// imgEl.height = '100'