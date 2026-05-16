let h1=document.querySelector("h1");
function changeColor(color,delay){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            h1.style.color=color;
            resolve("color changed");
        },delay);
    });
}
changeColor("red",1000)
    .then(()=>{
        console.log("red");
        return changeColor("orange",1000);
    })
    .then(()=>{
        console.log("orange");
    });


async function greet() {
    // throw "good";
    return "good";
}
greet()
    .then((result)=>{
        console.log("successed");
        console.log("result",result);
    });
