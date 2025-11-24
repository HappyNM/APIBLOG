import express from 'express';
//import mongoose=>database connection
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import blogRoutes from './Routes/blogRoutes.js';
import authRoutes from './Routes/authRoute.js';
import userRoutes from './Routes/userRoutes.js';
//READ from env file
dotenv.config();


//setup express app
const app= express()
//allow access from frontend


// we will be fetching/working with json(key-valuepair) to enable req.body
app.use(express.json({limit:'10mb'}));
//enable CORS
app.use(cors({ origin: 'http://localhost:3000',credentials:true }));

// make the uploads folder publicly accessible(access from frontend)
app.use("/uploads", express.static("uploads"));


//test route
app.get("/test", (req,res)=>{
    res.send("<h1>Test route loaded</h1>")
})

//base url for blog routes
app.use("/api/blogs", blogRoutes);

//auth routes (must be mounted before the 404 handler)
app.use("/api/auth", authRoutes);

//USER routes
app.use("/api/users", userRoutes);


//All routes not specified (404 catch-all)
app.use((req,res)=>{
    res.status(404).send("<h1>404! Page not found</h1>")
})


//connect to mongoDB
const db=process.env.MONGO_URI;

async function dbconnection() {
    try {
        await mongoose.connect(db);
        console.log("Connected to MongoDB");
        // start server
        app.listen(4000,()=>{
    console.log("Server running at http://localhost:4000");
    
})

    } catch (error) {
        console.log(error,"Failed to connect to DB");
        
    }
}
dbconnection();

