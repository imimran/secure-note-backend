import { PostModel, IPost } from '../models/post.model';

export class PostRepository {
  async create(data: Partial<IPost>): Promise<IPost> {
    return await PostModel.create(data);
  }

  async findAllPaginated(page: number, limit: number): Promise<{ posts: IPost[]; total: number }> {
    const skip = (page - 1) * limit;
    const [posts, total] = await Promise.all([
      PostModel.find().populate('author', 'username email').skip(skip).limit(limit).sort({ _id: -1 }).exec(),
      PostModel.countDocuments()
    ]);
    return { posts, total };
  }
}