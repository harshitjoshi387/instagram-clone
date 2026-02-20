const mongoose= require('mongoose')

const userSchema= new  mongoose.Schema({
    name :{
        type:String,
        unique:[true,"username already exits"],
        required:[true,"username is required"]
    },
    email:{
        type:String,
        unique:[true,"email already exits"],
        required:[true,"email is required"]

    }, 
    password:{
        type:String,
        required:[true,"password is required"]
    },
    bio:String,
    ProfileImage:{
        type:String,
        default:"https://ik.imagekit.io/jben2nwj5/avatar-default-user-profile-icon-simple-flat-grey-vector-57234191.webp?updatedAt=1770825792747"
    }
    
    
})
 const userModel=mongoose.model("users",userSchema)
 
 module.exports=userModel   