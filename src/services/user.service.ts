import { UserRepository } from '../repositories/user.repository';
import { ApiError } from '../utils/api-error';
import { Role } from '../constants/roles';

export class UserService {
  private userRepo = new UserRepository();

  async getUsers(page: number, limit: number) {
    return await this.userRepo.findAllPaginated(page, limit);
  }

  async getUserById(id: string) {
    const user = await this.userRepo.findById(id);
    if (!user) throw new ApiError(404, 'User not found');
    return user;
  }

  async updateUser(id: string, updateData: any) {
    const user = await this.userRepo.updateById(id, updateData);
    if (!user) throw new ApiError(404, 'User not found');
    return user;
  }

  async deleteUser(id: string) {
    const user = await this.userRepo.deleteById(id);
    if (!user) throw new ApiError(404, 'User not found');
    return user;
  }

  async getUsersByInterests() {
    return await this.userRepo.groupByInterests();
  }

  async getUserPostsAggregation(targetUserId: string, requestingUser: { userId: string; role: Role }) {
    if (requestingUser.role !== Role.ADMIN && requestingUser.userId !== targetUserId) {
      throw new ApiError(403, 'Forbidden: You can only query your own aggregated posts');
    }

    const results = await this.userRepo.findUserWithPostsPipeline(targetUserId);
    if (!results.length) {
      throw new ApiError(404, 'User not found');
    }
    return results[0];
  }
}