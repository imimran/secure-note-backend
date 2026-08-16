import { Request, Response, NextFunction } from 'express';
import { PostService } from '../services/post.service';
import { ApiResponse } from '../utils/api-response';

const postService = new PostService();

export const createPost = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const post = await postService.createPost(req.user!.userId, req.body);
    res.status(201).json(ApiResponse.success(post, 'Post created successfully'));
  } catch (error) {
    next(error);
  }
};

export const getPosts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const { posts, total } = await postService.getPosts(page, limit);
    res.status(200).json(ApiResponse.paginated(posts, total, page, limit));
  } catch (error) {
    next(error);
  }
};