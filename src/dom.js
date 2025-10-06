'use strict';

// console.log(window.innerHeight);
// 
// const divContainer = document.getElementById("container");
// const divImageContainer = document.getElementsByClassName("image-container");
// console.dir(divContainer)
// console.dir(divImageContainer);
// console.log(document.images)
// console.log(document.anchors);
// console.log(document.links);
// console.log(document.forms);
// console.dir(container);// Do not use 
// 
//* Create
// const article = document.createElement('article')
// const parArticle = document.createElement('p')
// const textNode = document.createTextNode('Stiga')
// const plainText = 'DHS'
// console.log(textNode)
// console.log(article)
// divContainer.append(article)
// article.append(parArticle)
// parArticle.append('Donic')
// parArticle.appendChild(textNode);
// console.log(parArticle.textContent)
// parArticle.textContent += ' ButterFly'
// console.log(parArticle.textContent);
// parArticle.innerHTML = 'TSP'
// console.log(parArticle.textContent);
// console.log(divContainer.cloneNode())
// const clList = divContainer.classList;
// clList.toggle('p-cont');
// console.log(clList);
// clList.toggle("p-cont");
// console.log(clList)
// console.log(divContainer.className);
// console.log(divContainer.removeAttribute('class'));

//*Керування розповсюдженням подій
const body = document.body;
const section = document.querySelector('section');
const btn = document.querySelector('button')

// function clickHandler(e){
    // console.log("this >> ", this); // = currentTarget
     // console.log("e.target >> ", e.target); // ціль подіі, найбільш занурений елемент
    // console.log("e.currentTarget >> ", e.currentTarget);
//    console.log('-----------------------------')
//    e.target.style.backgroundColor = 'red'
// }

//* Bubbling and capturing / порядок виклику обробників

// * (capturing) на занурення
// body.addEventListener("click", clickHandler, { capture: true });
// section.addEventListener("click", clickHandler, { capture: true });
// btn.addEventListener("click", clickHandler, { capture: true });

//* (bubbling) на сплиття по дефолту
// btn.addEventListener("click", clickHandler);
// section.addEventListener("click", clickHandler);
// body.addEventListener("click", clickHandler);
// 

//* Припинення розповсюдження подій
let clickCounter = 0;
body.addEventListener("click", ()=>{
    clickCounter++;
    console.log('clickCounter >> ', clickCounter)
});
btn.addEventListener("click", (e) => {
  e.stopPropagation(); // припинення розповсюдження подій
});

//body capture
//section capture
//btn capture

//btn X
//section
//body
