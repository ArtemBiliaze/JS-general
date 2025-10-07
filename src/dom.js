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

const div = document.querySelector('.div')

div.addEventListener('click', function () {
    // this.classList.add('div2')
    // this.classList.remove("div");
    this.classList.toggle('div2')
})

div.style.color = 'red'

// div.className = 'div div2' //* className 

const h1 = document.createElement('h1')
document.body.appendChild(h1)
h1.classList.add('div')
h1.textContent = 'Я заголовок'

h1.addEventListener('click', function(){
    this.classList.toggle('div')
})