// this controller will have all blogs logic
//import blog model
import Blog from "../models/blogModel.js";

//view all blogs
async function getAllBlogs(req,res){
    try {
        const blogs= await Blog.find().populate("createdBy", "name email").sort({createdAt:-1})
        // 200 ok
        res.status(200).json(blogs)
    } catch (error) {
        //500 server error
        res.status(500).json({error:error.message})
        
    }
}

//get one blog
async function getOneBlog(req,res){
    try {
        const blogs= await Blog.findById(req.params.id)
        if(!blogs){
            //404-not found
            return res.status(404).json({message:"No blogs found"})
        }
        //incase blog is found return 200, with the blog
        // 200 ok
        res.status(200).json(blogs)
    } catch (error) {
        //500 server error
        res.status(500).json({message:error.message})
        
    }
}

async function createBlog(req,res){
    try {
        const blog= await Blog.create(req.body)
        //201-created successfully
        res.status(201).json(blog)
    } catch (error) {
        //500 server error
        res.status(500).json({message:error.message})
    }
}

async function deleteBlog(req,res){
    try {
        const blog= await Blog.findByIdAndDelete(req.params.id)
        if(!blog){
            //404-not found
            return res.status(404).json({message:"No blog found"})
        }
        //200-ok
        res.status(200).json({message:"Blog deleted successfully"})
    } catch (error) {
        //500 server error
        res.status(500).json({message:error.message})
    }
}

async function updateBlog(req,res){
    try {
        const blog= await Blog.findByIdAndUpdate(req.params.id, req.body, {new:true, runValidators:true})
        if(!blog){
            //404-not found
            return res.status(404).json({message:"No blog found"})
        }
        //200-ok
        res.status(200).json(blog)
    } catch (error) {
        //500 server error
        res.status(500).json({message:error.message})
    }
}

// export all function logic
export {getAllBlogs , getOneBlog , createBlog, deleteBlog, updateBlog};