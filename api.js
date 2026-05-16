let url="https://catfact.ninja/fact";

fetch(url)
    .then((res)=>{
        console.log("response",res);
        return res.json();
    })
    .then((data)=>{
        console.log(data.fact);
    })
    .catch((err)=>{
        console.log("error",err);
    });