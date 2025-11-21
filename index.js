let colorContEl= document.getElementById("colorCont");
let mybtnEl =document.getElementById("myBtn");

let colorArr=["blue","  yellow","pink","red","orange","purple"];
let lenofArr=colorArr.length;
  

function onchangeColor(){

   let randomNumber= Math.ceil(Math.random()*lenofArr);

   colorContEl.style.backgroundColor =colorArr[randomNumber];

}
mybtnEl.addEventListener("click",onchangeColor);