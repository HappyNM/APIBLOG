//import model
import bcrypt from "bcrypt";
import User from "../models/userModel.js";
async function registerUser(req,res){
    try {
        //what data is coming from the client
        const {name,email,password} = req.body;
        //check if user already exists
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message:"User already exists"});
        }

        //hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        //create new user
        const newUser= await User.create({name,email,password: hashedPassword});

        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}

// login user
async function loginUser(req,res){
    try {
        const {email,password} = req.body;
        const existingUser = await User.findOne({email});
        if(!existingUser){
            return res.status(400).json({message:"User does not exist"});
        }
        //compare password
        const isPasswordValid = await bcrypt.compare(password, existingUser.password);
        if(!isPasswordValid){
            return res.status(400).json({message:"Invalid credentials"});
        }
        //login successful
        res.status(200).json(existingUser);
    } catch (error) {
        res.status(500).json({error: error.message})
    }
    
}

export {registerUser,loginUser };