import mongoose from "mongoose";

// create a plan of your data(blueprint)
const {Schema} = mongoose;

//schema=blueprint

const BlogSchema = new Schema(
    {
        title: {type: String, required: true},
        snippet: {type: String, required: true},
        body: {type: String, required: true},
        // reference a user
        createdBy:{type: mongoose.Schema.Types.ObjectId, ref:"User"}
        
    }
    //timestamp->  tell us when something is created or modified
    , {timestamps: true}
)

// create the actual collection/model

const Blog= mongoose.model("blog",BlogSchema)

export default Blog;