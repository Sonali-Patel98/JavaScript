let gameseq=[];
let userSeq=[];
let btns=["one","two","three","four","five"]
let started=false;
let level=0;
document.addEventListener("keypress",function(){
    if(started==false){
        started=true;
        levelUp();
    }
});
function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },150);
}
let h3=document.querySelector("h3")
function levelUp(){
    level++;
    h3.innerText=`level ${level}`;
    let randomInx=Math.floor(Math.random()*3);
    let randcolor=btns[randomInx];
    let randbtn=document.querySelector(`.${randcolor}`);
    console.log(randbtn);
    console.log(randcolor);
    console.log(randomInx);
    btnFlash(randbtn);
}

