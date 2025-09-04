import {
  users,
  posts,
  brands,
  postBrandTags,
  likes,
  comments,
  follows,
  type User,
  type UpsertUser,
  type InsertPost,
  type Post,
  type InsertBrand,
  type Brand,
  type InsertPostBrandTag,
  type PostBrandTag,
  type InsertLike,
  type Like,
  type InsertComment,
  type Comment,
  type InsertFollow,
  type Follow,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, sql, and } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Post operations
  createPost(post: InsertPost): Promise<Post>;
  getPostsByUser(userId: string): Promise<Post[]>;
  getFeedPosts(userId?: string, limit?: number): Promise<any[]>;
  getPost(id: string): Promise<any>;
  deletePost(id: string, userId: string): Promise<boolean>;
  
  // Brand operations
  createBrand(brand: InsertBrand): Promise<Brand>;
  getBrands(): Promise<Brand[]>;
  getBrandByName(name: string): Promise<Brand | undefined>;
  
  // Brand tag operations
  createPostBrandTag(tag: InsertPostBrandTag): Promise<PostBrandTag>;
  getPostBrandTags(postId: string): Promise<any[]>;
  
  // Like operations
  toggleLike(userId: string, postId: string): Promise<boolean>;
  getLikeCount(postId: string): Promise<number>;
  isPostLiked(userId: string, postId: string): Promise<boolean>;
  
  // Comment operations
  createComment(comment: InsertComment): Promise<Comment>;
  getComments(postId: string): Promise<any[]>;
  deleteComment(id: string, userId: string): Promise<boolean>;
  
  // Follow operations
  toggleFollow(followerId: string, followingId: string): Promise<boolean>;
  getFollowerCount(userId: string): Promise<number>;
  getFollowingCount(userId: string): Promise<number>;
  isFollowing(followerId: string, followingId: string): Promise<boolean>;
  
  // User stats
  getUserStats(userId: string): Promise<{
    postsCount: number;
    followersCount: number;
    followingCount: number;
    likesCount: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Post operations
  async createPost(post: InsertPost): Promise<Post> {
    const [newPost] = await db.insert(posts).values(post).returning();
    return newPost;
  }

  async getPostsByUser(userId: string): Promise<Post[]> {
    return await db
      .select()
      .from(posts)
      .where(eq(posts.userId, userId))
      .orderBy(desc(posts.createdAt));
  }

  async getFeedPosts(userId?: string, limit = 50): Promise<any[]> {
    const query = db
      .select({
        id: posts.id,
        userId: posts.userId,
        imageUrl: posts.imageUrl,
        caption: posts.caption,
        timeOfDay: posts.timeOfDay,
        createdAt: posts.createdAt,
        user: {
          id: users.id,
          username: users.username,
          profileImageUrl: users.profileImageUrl,
        },
        likeCount: sql<number>`(
          SELECT COUNT(*) FROM ${likes} 
          WHERE ${likes.postId} = ${posts.id}
        )`.as('like_count'),
        commentCount: sql<number>`(
          SELECT COUNT(*) FROM ${comments} 
          WHERE ${comments.postId} = ${posts.id}
        )`.as('comment_count'),
        isLiked: userId ? sql<boolean>`(
          SELECT EXISTS(
            SELECT 1 FROM ${likes} 
            WHERE ${likes.postId} = ${posts.id} 
            AND ${likes.userId} = ${userId}
          )
        )`.as('is_liked') : sql<boolean>`false`.as('is_liked'),
      })
      .from(posts)
      .innerJoin(users, eq(posts.userId, users.id))
      .orderBy(desc(posts.createdAt))
      .limit(limit);

    return await query;
  }

  async getPost(id: string): Promise<any> {
    const [post] = await db
      .select({
        id: posts.id,
        userId: posts.userId,
        imageUrl: posts.imageUrl,
        caption: posts.caption,
        timeOfDay: posts.timeOfDay,
        createdAt: posts.createdAt,
        user: {
          id: users.id,
          username: users.username,
          profileImageUrl: users.profileImageUrl,
        },
      })
      .from(posts)
      .innerJoin(users, eq(posts.userId, users.id))
      .where(eq(posts.id, id));
    
    return post;
  }

  async deletePost(id: string, userId: string): Promise<boolean> {
    const result = await db
      .delete(posts)
      .where(and(eq(posts.id, id), eq(posts.userId, userId)));
    return (result.rowCount || 0) > 0;
  }

  // Brand operations
  async createBrand(brand: InsertBrand): Promise<Brand> {
    const [newBrand] = await db.insert(brands).values(brand).returning();
    return newBrand;
  }

  async getBrands(): Promise<Brand[]> {
    return await db.select().from(brands).orderBy(brands.name);
  }

  async getBrandByName(name: string): Promise<Brand | undefined> {
    const [brand] = await db.select().from(brands).where(eq(brands.name, name));
    return brand;
  }

  // Brand tag operations
  async createPostBrandTag(tag: InsertPostBrandTag): Promise<PostBrandTag> {
    const [newTag] = await db.insert(postBrandTags).values(tag).returning();
    return newTag;
  }

  async getPostBrandTags(postId: string): Promise<any[]> {
    return await db
      .select({
        id: postBrandTags.id,
        xPosition: postBrandTags.xPosition,
        yPosition: postBrandTags.yPosition,
        brand: {
          id: brands.id,
          name: brands.name,
          logoUrl: brands.logoUrl,
          websiteUrl: brands.websiteUrl,
        },
      })
      .from(postBrandTags)
      .innerJoin(brands, eq(postBrandTags.brandId, brands.id))
      .where(eq(postBrandTags.postId, postId));
  }

  // Like operations
  async toggleLike(userId: string, postId: string): Promise<boolean> {
    const existingLike = await db
      .select()
      .from(likes)
      .where(and(eq(likes.userId, userId), eq(likes.postId, postId)));

    if (existingLike.length > 0) {
      await db
        .delete(likes)
        .where(and(eq(likes.userId, userId), eq(likes.postId, postId)));
      return false; // Unliked
    } else {
      await db.insert(likes).values({ userId, postId });
      return true; // Liked
    }
  }

  async getLikeCount(postId: string): Promise<number> {
    const [result] = await db
      .select({ count: sql<number>`count(*)` })
      .from(likes)
      .where(eq(likes.postId, postId));
    return result.count;
  }

  async isPostLiked(userId: string, postId: string): Promise<boolean> {
    const [result] = await db
      .select({ exists: sql<boolean>`1` })
      .from(likes)
      .where(and(eq(likes.userId, userId), eq(likes.postId, postId)));
    return !!result;
  }

  // Comment operations
  async createComment(comment: InsertComment): Promise<Comment> {
    const [newComment] = await db.insert(comments).values(comment).returning();
    return newComment;
  }

  async getComments(postId: string): Promise<any[]> {
    return await db
      .select({
        id: comments.id,
        content: comments.content,
        createdAt: comments.createdAt,
        user: {
          id: users.id,
          username: users.username,
          profileImageUrl: users.profileImageUrl,
        },
      })
      .from(comments)
      .innerJoin(users, eq(comments.userId, users.id))
      .where(eq(comments.postId, postId))
      .orderBy(desc(comments.createdAt));
  }

  async deleteComment(id: string, userId: string): Promise<boolean> {
    const result = await db
      .delete(comments)
      .where(and(eq(comments.id, id), eq(comments.userId, userId)));
    return (result.rowCount || 0) > 0;
  }

  // Follow operations
  async toggleFollow(followerId: string, followingId: string): Promise<boolean> {
    if (followerId === followingId) return false;

    const existingFollow = await db
      .select()
      .from(follows)
      .where(and(eq(follows.followerId, followerId), eq(follows.followingId, followingId)));

    if (existingFollow.length > 0) {
      await db
        .delete(follows)
        .where(and(eq(follows.followerId, followerId), eq(follows.followingId, followingId)));
      return false; // Unfollowed
    } else {
      await db.insert(follows).values({ followerId, followingId });
      return true; // Followed
    }
  }

  async getFollowerCount(userId: string): Promise<number> {
    const [result] = await db
      .select({ count: sql<number>`count(*)` })
      .from(follows)
      .where(eq(follows.followingId, userId));
    return result.count;
  }

  async getFollowingCount(userId: string): Promise<number> {
    const [result] = await db
      .select({ count: sql<number>`count(*)` })
      .from(follows)
      .where(eq(follows.followerId, userId));
    return result.count;
  }

  async isFollowing(followerId: string, followingId: string): Promise<boolean> {
    const [result] = await db
      .select({ exists: sql<boolean>`1` })
      .from(follows)
      .where(and(eq(follows.followerId, followerId), eq(follows.followingId, followingId)));
    return !!result;
  }

  // User stats
  async getUserStats(userId: string): Promise<{
    postsCount: number;
    followersCount: number;
    followingCount: number;
    likesCount: number;
  }> {
    const [postsCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(posts)
      .where(eq(posts.userId, userId));

    const [followersCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(follows)
      .where(eq(follows.followingId, userId));

    const [followingCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(follows)
      .where(eq(follows.followerId, userId));

    const [likesCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(likes)
      .innerJoin(posts, eq(likes.postId, posts.id))
      .where(eq(posts.userId, userId));

    return {
      postsCount: postsCount.count,
      followersCount: followersCount.count,
      followingCount: followingCount.count,
      likesCount: likesCount.count,
    };
  }
}

export const storage = new DatabaseStorage();
