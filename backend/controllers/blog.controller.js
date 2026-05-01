import Blog from "../models/Blog.model.js";

export const getBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find().sort({ createdAt: -1 }).populate({
            path: 'author',
            select: 'name email'
        });
        res.status(200).json(blogs);
    } catch (error) {
        console.log("Error in getBlogs controller", error.message);
        res.status(500).json({ error: "Internal Server Error" });
    }
}

export const getBlog = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id).populate({
            path: 'author',
            select: 'name email'
        });

        if (!blog) {
             return res.status(404).json({ error: "Blog not found" });
        }

        res.status(200).json(blog);
    } catch (error) {
        console.log("Error in getBlog controller", error.message);
        res.status(500).json({ error: "Internal Server Error" });
    }
}

export const createBlog = async (req, res) => {
     try {
          const { title, category, content, image } = req.body;
          const authorId = req.userId; // Provided by protectRoute middleware

          if (!title || !category || !content || !image) {
              return res.status(400).json({ error: "All fields are required" });
          }

          const newBlog = new Blog({
              author: authorId,
              title,
              category,
              content,
              image
          });

          await newBlog.save();
          // Populate author context returning it
          await newBlog.populate('author', 'name email');

          res.status(201).json(newBlog);
     } catch (error) {
          console.log("Error in createBlog controller", error.message);
          res.status(500).json({ error: "Internal Server Error" });
     }
}

export const getUserBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find({ author: req.userId }).sort({ createdAt: -1 }).populate({
            path: 'author',
            select: 'name email'
        });
        res.status(200).json(blogs);
    } catch (error) {
        console.log("Error in getUserBlogs controller", error.message);
        res.status(500).json({ error: "Internal Server Error" });
    }
}
