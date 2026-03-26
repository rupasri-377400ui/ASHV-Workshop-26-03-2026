import express from 'express';
const app=express();
app.get('/',(req,res)=>{
    res.send("hello,welcome to mits")
})
app.listen(3000,()=>{
    console.log("server is running on port 3000");
})