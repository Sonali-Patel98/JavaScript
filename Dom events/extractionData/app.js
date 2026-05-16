let form=document.querySelector("form");
// data extraction
form.addEventListener("submit",function(event){
    event.preventDefault();
//     alert("form submitted");
//     let user=this.elements[0];
//     let pass=this.elements[1];
//     console.log(user.value);
//     console.log(pass.value);
});

// change event
// let user=document.querySelector("#user");
// user.addEventListener("change",function(){
//     console.log("final value=",this.value);
// });
// let pass=document.querySelector("#pass");
// pass.addEventListener("change",function(){
//     console.log("pass value=",this.value);
// });

//input event
let user1=document.querySelector("#user");
user1.addEventListener("input",function(){
    console.log("final value=",this.value);
});
