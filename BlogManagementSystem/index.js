const express=require("express");
const app=express();
const port=8800;
const path=require("path");
const { title } = require("process");
app.set("view engine", "ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.listen(port,()=>{
    console.log("listening to port :8800");
});
let array=[
    {
       title:"",
       content:"",
    },
];
app.get("/",(req,res)=>{
    res.render("AllBlog.ejs",{array});
});
app.get("/form",(req,res)=>{
    res.render("addBlog.ejs");
});
app.post("/",(req,res)=>{
    let { title , content}=req.body;
    array.push({title,content});
    res.redirect("/");
});