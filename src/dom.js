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

const section = document.createElement('section')
const divRoot  = document.querySelector('#root')

//* доодавання дочірнього єлемента append(кінець)/prepend(початок)
divRoot.append(section);
section.textContent = 'Lorem ipsum'
section.style.backgroundColor = 'grey'

const article = document.createElement('article')
divRoot.prepend(article)
article.textContent = 'article is the first child'

//*додавання сіблінгів before/after
const btn = document.createElement('button')
section.after(btn)
btn.textContent = 'New Button'

//*видалення
const divForRemovable = document.querySelector(".removable");
divForRemovable.addEventListener('mouseenter', function(){
    this.remove()
})