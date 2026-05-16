let btn=document.querySelector("#user");
let pra=document.querySelector("p");
btn.addEventListener("input",function(){
    console.log(this.value);
    pra.innerText=btn.value;
});