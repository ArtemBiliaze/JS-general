// *Коритсувацькиі атрібути / data-*атрібути

const btns = document.querySelectorAll("button");

// *data-set => dataset.host
function btnClickHandler(e) {
  console.log(e.target.dataset.host);
}

// btns[0].onclick = btnClickHandler;
// btns[1].onclick = btnClickHandler;
btns.forEach((b) => (b.onclick = btnClickHandler));

// *data-userName => dataset.username
// *data-user-name => dataset.userName
console.log(btns[0].dataset.username)
console.log(btns[1].dataset.userName);

const colorBtns = document.querySelectorAll('div > button');

function changeColor(e){
    document.body.style.background = e.target.dataset.color;
}

colorBtns.forEach(b => b.onclick = changeColor)