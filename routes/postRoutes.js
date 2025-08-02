import express from 'express';
import {
    createPost,
    getPosts,
    getPostById,
    updatePost,
    deletePost,
    likePost,
    getTrendingPosts,
} from '../controllers/postController.js';

const router = express.Router();

// Get top 3 trending posts
router.get('/trending', getTrendingPosts)
// Like a post
router.put('/:id/like', likePost); 
router.get('/', getPosts );
router.get('/:id', getPostById );
router.post('/', createPost);
router.put('/:id', updatePost);
router.delete('/:id', deletePost);

export default router;