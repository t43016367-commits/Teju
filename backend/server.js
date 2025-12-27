const express =required("express");
const mongoose=required("mongoose");
const user=required("./src/models/user")


const app=express();

app.use(express.json());

app.get("/",(res,req)=>{
    res.send("created successfully");
});
app.post("/user",async(req,res)=>{
    const data=req.body;

    const user=await UserActivation.create(data);
    res.json(user)
});
app.listen(5000,()=>{
    mongoose.connect("mongodb://localhost:27017/teju")
    .then(console.log(mongoDB.connected"))
    .catch(err=>console.log(err));

    console.log("server started at 5000"); 
});

