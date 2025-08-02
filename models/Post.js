import { timeStamp } from "console";
import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    title: String,
    content: String,
    author: String,
    likes: {
        type: Number,
        default: 0,
    }
} , {
    timeStamps: true,
});

const Post = mongoose.model('Post' , postSchema);

export default Post;