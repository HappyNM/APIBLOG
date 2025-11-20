import mongoose from "mongoose";
const { Schema } = mongoose;

// the users model will have name, email,password, profile picture

// create user schema
 const userSchema = new Schema({
    name:{
        type:String,
        required:true, trim:true
    },

    email:{type:String,
        required:true,
        trim:true},

    password:{
        type:String,
        required:true
    },

    profilePicture:{type:String}        
},{
    timestamps:true
});
 
// create user model
const User = mongoose.model("User", userSchema);
export default User;