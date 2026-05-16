let url="http://universities.hipolabs.com/search?name=";
let btn=document.querySelector("button");
btn.addEventListener("click",async()=>{
    let inpbox=document.querySelector("input");
    let inp=inpbox.value;
    inpbox.value="";
    let country=await getColleges(inp);
    Show(country);

});
function Show(country){
    let list=document.querySelector("#list");
    list.innerText="";
    for(let col of country){
        let li=document.createElement("li");
        li.innerText=col.name;
        list.appendChild(li);
    }
}
async function getColleges(country) {
    try{
        let res= await axios.get(url + country);
        return res.data;
    }
    catch(e){
        console.log("error",e);
        return [];
    }
}
