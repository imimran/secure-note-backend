import { PostRepository } from '../repositories/post.repository';

export class PostService {
  private postRepo = new PostRepository();

  async createPost(userId: string, data: { title: string; body: string }) {
    return await this.postRepo.create({ ...data, author: userId as any });
  }

  async getPosts(page: number, limit: number) {
    return await this.postRepo.findAllPaginated(page, limit);
  }
}