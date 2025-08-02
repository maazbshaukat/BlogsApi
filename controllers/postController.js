import Post from "../models/Post.js";

export const createPost = async (req , res) => {
    try {
        const savedPost = await Post.create(req.body);
        res.status(201).json(savedPost);
    } catch (error) {
        res.status(400).json({error: error.message})
    }
};

export const getPosts = async (req , res) => {
    try {
        const posts = await Post.find();
        res.json(posts);
    } catch (error) {
        res.status(500).json({error: error.message})
    }
};

export const getPostById = async (req , res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({error: `Post Not Found.`});
        res.json(post);
    } catch (error) {
        res.status(500).json({error: error.message})
    }
};

export const updatePost = async (req , res) => {
    try {
        const updatedPost = await Post.findByIdAndUpdate(req.params.id , req.body , {new: true});
        if (!updatePost) return res.status(404).json({error: `Post Not Found.`});
        res.json(updatedPost);
    } catch (error) {
        res.status(400).json({error: error.message})
    }
};

export const deletePost = async (req , res) => {
    try {
        const deletedPost = await Post.findByIdAndDelete(req.params.id);
        res.json({message: `Post Deleted Successfully`});
    } catch (error) {
        res.status(500).json({error: error.message})
    }
};

export const likePost = async (req , res) => {
    try {
        const updatedLike = await Post.findByIdAndUpdate(req.params.id , { $inc: {likes : 1 }} , {new: true});
        if (!updatedLike) return res.status(404).json({error: `Post Not Found.`});
        res.json(updatedLike);
    } catch (error) {
        res.status(500).json({error: error.message})
    }
};

export const getTrendingPosts = async (req , res) => {
    try {
        const trendingPosts = await Post.find().sort( { likes: -1 } ).limit(3);
        res.json(trendingPosts);
    } catch (error) {
        res.status(500).json({error: error.message})
    }
};



