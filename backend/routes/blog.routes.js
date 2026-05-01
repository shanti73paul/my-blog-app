import express from 'express';
import { getBlogs, getBlog, createBlog, getUserBlogs } from '../controllers/blog.controller.js';
import { protectRoute } from '../middleware/protectRoute.js';

const router = express.Router();

router.get('/', getBlogs);
router.get('/my-blogs', protectRoute, getUserBlogs);
router.get('/:id', getBlog);
router.post('/', protectRoute, createBlog);

export default router;
