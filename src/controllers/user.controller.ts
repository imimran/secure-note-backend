import { Request, Response, NextFunction } from 'express';
import { UserService } from '../services/user.service';
import { ApiResponse } from '../utils/api-response';

const userService = new UserService();

export const getUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const { users, total } = await userService.getUsers(page, limit);
    res.status(200).json(ApiResponse.paginated(users, total, page, limit));
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await userService.getUserById(req.params.id);
    res.status(200).json(ApiResponse.success(user));
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await userService.updateUser(req.params.id, req.body);
    res.status(200).json(ApiResponse.success(user, 'User updated successfully'));
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await userService.deleteUser(req.params.id);
    res.status(200).json(ApiResponse.success(null, 'User deleted successfully'));
  } catch (error) {
    next(error);
  }
};

export const getUsersByInterests = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await userService.getUsersByInterests();
    res.status(200).json(ApiResponse.success(data, 'Users grouped by interests successfully'));
  } catch (error) {
    next(error);
  }
};

export const getUserPostsAggregation = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await userService.getUserPostsAggregation(req.params.id, req.user!);
    res.status(200).json(ApiResponse.success(data, 'User posts retrieved via aggregation pipeline'));
  } catch (error) {
    next(error);
  }
};