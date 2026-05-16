let sbt=document.getElementById("sbt");
let random=Math.floor(Math.random()*100)+1;
let play=document.getElementById("play");

let limit=5;
sbt.onclick=function(){
    let guess=document.getElementById("guess");
    let value=document.getElementById("value");
    let left=document.getElementById("left");
    let values=Number(guess.value);
    if(values>random){
        value.innerText="too much greater";
        left.innerText=--limit;
        guess.value="";
    }
    else if(values<random){
        value.innerText="you guess small";
        left.innerText=--limit;
        guess.value="";
    }
    else if(values==random){
        value.innerText="you guess right";
        guess.value="";
        left.innerText=--limit;
        sbt.disabled=true;
    }
    if(limit==0 && values!=random){
        value.innerText="Game Over! the number was " + random;
        guess.value="";
        sbt.disabled=true;
    }
}
play.onclick=function(){
    random=Math.floor(Math.random()*100)+1;
    limit=5;
    left.innerText=limit;
    value.innerText="";
    guess.value="";
    sbt.disabled=false;
}
