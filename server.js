import express from 'express';
import sum from './sum.js';

const app=express();

app.listen(8080,()=>{
    console.log("server listen on 8080")
})
app.get("/home",async(req ,res)=>{
    res.json({
        msg:"hi i am json formate"
    })
})
app.get("/getSum/:a/:b",async(req,res)=>{
    const {a,b}=req.params;
    res.json({
        ans:sum(parseInt(a),parseInt(b))
    })
})