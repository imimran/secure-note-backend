import { UserModel, IUser } from '../models/user.model';
import { Types } from 'mongoose';

export class UserRepository {
  async create(data: Partial<IUser>): Promise<IUser> {
    return await UserModel.create(data);
  }

  async findByEmail(email: string): Promise<IUser | null> {
    return await UserModel.findOne({ email }).exec();
  }

  async findById(id: string): Promise<IUser | null> {
    return await UserModel.findById(id).select('-passwordHash').exec();
  }

  async findAllPaginated(page: number, limit: number): Promise<{ users: IUser[]; total: number }> {
    const skip = (page - 1) * limit;
    const [users, total] = await Promise.all([
      UserModel.find().select('-passwordHash').skip(skip).limit(limit).sort({ _id: -1 }).exec(),
      UserModel.countDocuments()
    ]);
    return { users, total };
  }

  async updateById(id: string, updateData: Partial<IUser>): Promise<IUser | null> {
    return await UserModel.findByIdAndUpdate(id, updateData, { new: true })
      .select('-passwordHash')
      .exec();
  }

  async deleteById(id: string): Promise<IUser | null> {
    return await UserModel.findByIdAndDelete(id).exec();
  }


// Group Users by Interests
  async groupByInterests(): Promise<any[]> {
    return await UserModel.aggregate([
      { $unwind: '$interests' },
      {
        $group: {
          _id: '$interests',
          usersCount: { $sum: 1 },
          users: {
            $push: {
              _id: '$_id',
              username: '$username',
              email: '$email'
            }
          }
        }
      },
      { $project: { interest: '$_id', usersCount: 1, users: 1, _id: 0 } },
      { $sort: { usersCount: -1 } }
    ]).exec();
  }

  
  // User Posts ($lookup)
  async findUserWithPostsPipeline(userId: string): Promise<any[]> {
    return await UserModel.aggregate([
      { $match: { _id: new Types.ObjectId(userId) } },
      {
        $lookup: {
          from: 'posts',
          localField: '_id',
          foreignField: 'author',
          as: 'posts'
        }
      },
      {
        $project: {
          passwordHash: 0
        }
      }
    ]).exec();
  }
}