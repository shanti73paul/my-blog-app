import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User.model.js';
import Blog from './models/Blog.model.js';

dotenv.config();

const MOCK_BLOGS = [
  {
    title: "Mastering React 19: New Features to Note",
    category: "Development",
    content: "React 19 brings a paradigm shift in how we build user interfaces. With improved Concurrent Mode and new APIs for forms and transitions, the developer experience has seen a massive upgrade.\n\nIn this post, we'll dive into the specifics of what makes React 19 a worthwhile upgrade for any modern web application.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Understanding Tailwind CSS v4 Enhancements",
    category: "Design",
    content: "Tailwind v4 brings massive engine performance upgrades, JIT by default across all workflows, and fresh design tokens out of the box. No more long build times or huge CSS files in development.",
    image: "https://images.unsplash.com/photo-1618477247222-acaffac675ae?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "The Future of Web Accessibility",
    category: "Insights",
    content: "Accessibility is no longer an afterthought. How modern frameworks are paving the way for inclusive design by default. Learn how to implement basic WAI-ARIA standards seamlessly.",
    image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Optimizing Vite Builds for Production",
    category: "DevOps",
    content: "A deep dive into advanced Vite configurations to minimize bundle sizes, chunk smartly, and compress assets efficiently using Rollup plugins under the hood.",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Modern UI/UX Trends in 2026",
    category: "Design",
    content: "From glassmorphism refinements to bento-box layouts, explore what the most aesthetic digital products are doing right now. Dark mode is evolving into high-contrast neon accents.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Fullstack Architecture: Next.js vs Remix",
    category: "Architecture",
    content: "An unbiased comparison of two giants in the React ecosystem. Which one should you pick for your next major enterprise application? We look at server actions, loaders, and caching.",
    image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=1000&auto=format&fit=crop",
  }
];

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB for Seeding...");

        // Create a dummy user
        const hashedPassword = await bcrypt.hash("password123", 10);
        let author = await User.findOne({ email: "demo@devblog.com" });
        if(!author) {
            author = new User({
                name: "Demo Admin",
                email: "demo@devblog.com",
                password: hashedPassword
            });
            await author.save();
        }

        // Add author reference to all blogs
        const blogsWithAuthor = MOCK_BLOGS.map(blog => ({
            ...blog,
            author: author._id
        }));

        await Blog.deleteMany({}); // clear existing
        await Blog.insertMany(blogsWithAuthor);

        console.log("Database successfully seeded with 6 dummy blogs!");
        process.exit(0);
    } catch (err) {
        console.error("Failed to seed database", err);
        process.exit(1);
    }
};

seedDatabase();
