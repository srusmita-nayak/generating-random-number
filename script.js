const button = document.getElementById("btn");
const h3 = document.getElementById("sub");

button.onclick = function(){
  let num =   Math.floor(Math.random()*10+1);
  h3.textContent = num;

}