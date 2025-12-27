const mongoose=requre("mongoose");
const userSchema=new mongoose.schema({
    UserName:{
        type:String,
        required:true,
    },
    Email:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true,
    }
});
Medule,export=mongoose.model("User",userSchema);    
    