import dotenv from "dotenv";

dotenv.config();
const port= process.env.PORT || 8000;
import express from "express"
const app = express()
app.get('/',(req,res)=>{
    res.send("Hello Thisisi Home page")
});
app.get("/about",(req,res)=>{
    res.send("Hello this us the abut page")
})
app.listen(port,()=>{
    console.log(`sevrer connected on port ${port}`)
});