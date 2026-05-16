let btn=document.querySelectorAll("button");
// btn.onclick=function(){
//     console.log("button was clicked");
// };
// btn.onclick=function(){
//     alert("button was clicked");
// };
function sayHello(){
    alert("hello");
}
// btn.onclick=sayhello;
for(btns of btn){
    btns.onclick=sayHello;
}