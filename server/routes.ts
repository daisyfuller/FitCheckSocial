import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { 
  insertPostSchema, 
  insertBrandSchema, 
  insertCommentSchema,
  insertPostBrandTagSchema
} from "@shared/schema";
import { z } from "zod";
import { ObjectStorageService, ObjectNotFoundError } from "./objectStorage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Object Storage route for serving public files
  app.get("/public-objects/:filePath(*)", async (req, res) => {
    const filePath = req.params.filePath;
    const objectStorageService = new ObjectStorageService();
    try {
      const file = await objectStorageService.searchPublicObject(filePath);
      if (!file) {
        return res.status(404).json({ error: "File not found" });
      }
      objectStorageService.downloadObject(file, res);
    } catch (error) {
      console.error("Error searching for public object:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  // Object Storage routes for outfit photo uploads
  app.post('/api/objects/upload', isAuthenticated, async (req, res) => {
    const objectStorageService = new ObjectStorageService();
    try {
      const uploadURL = await objectStorageService.getObjectEntityUploadURL();
      res.json({ uploadURL });
    } catch (error) {
      console.error("Error getting upload URL:", error);
      res.status(500).json({ error: "Failed to get upload URL" });
    }
  });

  app.get("/objects/:objectPath(*)", async (req, res) => {
    const objectStorageService = new ObjectStorageService();
    try {
      const objectFile = await objectStorageService.getObjectEntityFile(
        req.path,
      );
      objectStorageService.downloadObject(objectFile, res);
    } catch (error) {
      console.error("Error accessing object:", error);
      if (error instanceof ObjectNotFoundError) {
        return res.sendStatus(404);
      }
      return res.sendStatus(500);
    }
  });

  app.put('/api/outfit-images', isAuthenticated, async (req: any, res) => {
    if (!req.body.imageURL) {
      return res.status(400).json({ error: "imageURL is required" });
    }

    try {
      const objectStorageService = new ObjectStorageService();
      const objectPath = await objectStorageService.trySetObjectEntityPath(
        req.body.imageURL,
      );

      res.status(200).json({
        objectPath: objectPath,
      });
    } catch (error) {
      console.error("Error setting outfit image:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Posts routes
  app.get('/api/posts/feed', async (req, res) => {
    try {
      const userId = (req.user as any)?.claims?.sub;
      const limit = parseInt(req.query.limit as string) || 50;
      const posts = await storage.getFeedPosts(userId, limit);
      res.json(posts);
    } catch (error) {
      console.error("Error fetching feed:", error);
      res.status(500).json({ message: "Failed to fetch feed" });
    }
  });

  app.get('/api/posts/user/:userId', async (req, res) => {
    try {
      const { userId } = req.params;
      const posts = await storage.getPostsByUser(userId);
      res.json(posts);
    } catch (error) {
      console.error("Error fetching user posts:", error);
      res.status(500).json({ message: "Failed to fetch user posts" });
    }
  });

  app.get('/api/posts/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const post = await storage.getPost(id);
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      res.json(post);
    } catch (error) {
      console.error("Error fetching post:", error);
      res.status(500).json({ message: "Failed to fetch post" });
    }
  });

  app.post('/api/posts', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertPostSchema.parse({
        ...req.body,
        userId
      });
      
      const post = await storage.createPost(validatedData);
      res.status(201).json(post);
    } catch (error) {
      console.error("Error creating post:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid post data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create post" });
    }
  });

  app.delete('/api/posts/:id', isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const userId = req.user.claims.sub;
      const success = await storage.deletePost(id, userId);
      
      if (!success) {
        return res.status(404).json({ message: "Post not found or unauthorized" });
      }
      
      res.json({ message: "Post deleted successfully" });
    } catch (error) {
      console.error("Error deleting post:", error);
      res.status(500).json({ message: "Failed to delete post" });
    }
  });

  // Likes routes
  app.post('/api/posts/:id/like', isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const userId = req.user.claims.sub;
      const liked = await storage.toggleLike(userId, id);
      const likeCount = await storage.getLikeCount(id);
      
      res.json({ liked, likeCount });
    } catch (error) {
      console.error("Error toggling like:", error);
      res.status(500).json({ message: "Failed to toggle like" });
    }
  });

  // Save/bookmark routes
  app.post('/api/posts/:id/save', isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const userId = req.user.claims.sub;
      
      // For now, just return a mock response since we don't have a saves table
      // In a real app, you'd implement a saves/bookmarks table
      const saved = Math.random() > 0.5; // Mock toggle behavior
      
      res.json({ saved });
    } catch (error) {
      console.error("Error toggling save:", error);
      res.status(500).json({ message: "Failed to toggle save" });
    }
  });

  // Comments routes
  app.get('/api/posts/:id/comments', async (req, res) => {
    try {
      const { id } = req.params;
      const comments = await storage.getComments(id);
      res.json(comments);
    } catch (error) {
      console.error("Error fetching comments:", error);
      res.status(500).json({ message: "Failed to fetch comments" });
    }
  });

  app.post('/api/posts/:id/comments', isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const userId = req.user.claims.sub;
      const validatedData = insertCommentSchema.parse({
        ...req.body,
        userId,
        postId: id
      });
      
      const comment = await storage.createComment(validatedData);
      res.status(201).json(comment);
    } catch (error) {
      console.error("Error creating comment:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid comment data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create comment" });
    }
  });

  // Brands routes
  app.get('/api/brands', async (req, res) => {
    try {
      const brands = await storage.getBrands();
      res.json(brands);
    } catch (error) {
      console.error("Error fetching brands:", error);
      res.status(500).json({ message: "Failed to fetch brands" });
    }
  });

  app.post('/api/brands', isAuthenticated, async (req: any, res) => {
    try {
      const validatedData = insertBrandSchema.parse(req.body);
      
      // Check if brand already exists
      const existingBrand = await storage.getBrandByName(validatedData.name);
      if (existingBrand) {
        return res.json(existingBrand);
      }
      
      const brand = await storage.createBrand(validatedData);
      res.status(201).json(brand);
    } catch (error) {
      console.error("Error creating brand:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid brand data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create brand" });
    }
  });

  // Brand tags routes
  app.get('/api/posts/:id/brand-tags', async (req, res) => {
    try {
      const { id } = req.params;
      const brandTags = await storage.getPostBrandTags(id);
      res.json(brandTags);
    } catch (error) {
      console.error("Error fetching brand tags:", error);
      res.status(500).json({ message: "Failed to fetch brand tags" });
    }
  });

  app.post('/api/posts/:id/brand-tags', isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const validatedData = insertPostBrandTagSchema.parse({
        ...req.body,
        postId: id
      });
      
      const brandTag = await storage.createPostBrandTag(validatedData);
      res.status(201).json(brandTag);
    } catch (error) {
      console.error("Error creating brand tag:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid brand tag data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create brand tag" });
    }
  });

  // User stats routes
  app.get('/api/users/:id/stats', async (req, res) => {
    try {
      const { id } = req.params;
      const stats = await storage.getUserStats(id);
      res.json(stats);
    } catch (error) {
      console.error("Error fetching user stats:", error);
      res.status(500).json({ message: "Failed to fetch user stats" });
    }
  });

  // Follow routes
  app.post('/api/users/:id/follow', isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const followerId = req.user.claims.sub;
      const followed = await storage.toggleFollow(followerId, id);
      
      res.json({ followed });
    } catch (error) {
      console.error("Error toggling follow:", error);
      res.status(500).json({ message: "Failed to toggle follow" });
    }
  });

  // Create sample posts for demonstration
  app.post('/api/create-sample-posts', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      // Sample fashion outfit posts
      const samplePosts = [
        {
          userId,
          imageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400",
          caption: "Y2K vibes with this metallic mini dress ✨ Perfect for a night out!",
          timeOfDay: "night" as const
        },
        {
          userId,
          imageUrl: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400", 
          caption: "Casual Sunday brunch look 🥐 Love how these wide-leg jeans feel so comfy yet chic",
          timeOfDay: "day" as const
        },
        {
          userId,
          imageUrl: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400",
          caption: "Channeling main character energy in this blazer combo 💼✨",
          timeOfDay: "day" as const
        },
        {
          userId,
          imageUrl: "https://images.unsplash.com/photo-1502720705749-871143f0e671?w=400",
          caption: "Soft grunge meets street style 🌟 This oversized sweater is everything",
          timeOfDay: "day" as const
        }
      ];

      const createdPosts = [];
      for (const postData of samplePosts) {
        const post = await storage.createPost(postData);
        createdPosts.push(post);
      }

      res.json({ message: "Sample posts created", posts: createdPosts });
    } catch (error) {
      console.error("Error creating sample posts:", error);
      res.status(500).json({ message: "Failed to create sample posts" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
