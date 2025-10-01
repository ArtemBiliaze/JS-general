//*First case to add listener
function showText() {
  console.log("Text");
}

//*Second case to add listener
const secondPar = document.querySelector("#second-par");
// console.log(secondPar)
const showDomText = function(){
    console.log('Dom Text')
}
secondPar.onclick = showDomText;

//*Third case to add listener
