const express=require('express')
const app=express()
const port=3000
const users=[
    {
        name:"sattar",
        age:21
    },{
    name:"haroon",
    age:32
    }
]
app.get("/users",(req,res)=>{
res.send(
    users
)
})
app.listen(port,()=>{
    console.log("server is running on port"+port)
})