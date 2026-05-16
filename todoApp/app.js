let btn=document.querySelector("button");
let ul=document.querySelector("ul");
let inp=document.querySelector("input");
btn.addEventListener("click",function(){
    let list=document.createElement("li");
    list.innerText=inp.value;
    ul.appendChild(list);
    //delete
    let del=document.createElement("button");
    del.innerText="delete";
    del.classList.add("delete");
    list.appendChild(del);
    inp.value="";
});
ul.addEventListener("click", function(event){
    let item=event.target.parentElement;
    item.remove();
})


//niche wala code new add element up apply nahi hora hai bubbling
// let delbtn=document.querySelectorAll(".delete");
// for(key of delbtn){
//     key.addEventListener("click",function(){
//         let par=this.parentElement;
//         par.remove();
//     })
// }
