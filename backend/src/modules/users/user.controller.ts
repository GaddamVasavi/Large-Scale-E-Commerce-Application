import { Request, Response, NextFunction } from 'express';
import { UserService } from './user.service';
import { AppError } from '../../middleware/errorHandler';
import { asyncHandler } from '../../middleware/asyncHandler';

export class UserController {
  static getProfile = asyncHandler(async (req: Request, res: Response) => {
    const userId = (req as any).user.id;
    const profile = await UserService.getProfile(userId);
    res.status(200).json({ success: true, data: profile });
  });

  static updateProfile = asyncHandler(async (req: Request, res: Response) => {
    const userId = (req as any).user.id;
    const updatedUser = await UserService.updateProfile(userId, req.body);
    res.status(200).json({ success: true, data: updatedUser });
  });

  static updateAvatar = asyncHandler(async (req: Request, res: Response) => {
    const userId = (req as any).user.id;
    const file = req.file;
    if (!file) {
      throw new AppError('Please upload a file', 400);
    }
    const result = await UserService.updateAvatar(userId, file);
    res.status(200).json({ success: true, data: result });
  });

  static removeAvatar = asyncHandler(async (req: Request, res: Response) => {
    const userId = (req as any).user.id;
    await UserService.removeAvatar(userId);
    res.status(200).json({ success: true, message: 'Avatar removed successfully' });
  });

  static getAddresses = asyncHandler(async (req: Request, res: Response) => {
    const userId = (req as any).user.id;
    const addresses = await UserService.getAddresses(userId);
    res.status(200).json({ success: true, data: addresses });
  });

  static addAddress = asyncHandler(async (req: Request, res: Response) => {
    const userId = (req as any).user.id;
    const address = await UserService.addAddress(userId, req.body);
    res.status(201).json({ success: true, data: address });
  });

  static updateAddress = asyncHandler(async (req: Request, res: Response) => {
    const userId = (req as any).user.id;
    const { addressId } = req.params;
    const address = await UserService.updateAddress(userId, addressId, req.body);
    res.status(200).json({ success: true, data: address });
  });

  static deleteAddress = asyncHandler(async (req: Request, res: Response) => {
    const userId = (req as any).user.id;
    const { addressId } = req.params;
    await UserService.deleteAddress(userId, addressId);
    res.status(200).json({ success: true, message: 'Address deleted successfully' });
  });

  static setDefaultAddress = asyncHandler(async (req: Request, res: Response) => {
    const userId = (req as any).user.id;
    const { addressId } = req.params;
    const address = await UserService.setDefaultAddress(userId, addressId);
    res.status(200).json({ success: true, data: address });
  });

  static getLoginHistory = asyncHandler(async (req: Request, res: Response) => {
    const userId = (req as any).user.id;
    const history = await UserService.getLoginHistory(userId);
    res.status(200).json({ success: true, data: history });
  });

  // Admin Methods
  static getAllUsers = asyncHandler(async (req: Request, res: Response) => {
    const result = await UserService.getAllUsers(req.query);
    res.status(200).json({ success: true, data: result });
  });

  static getUserById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const user = await UserService.getUserById(id);
    res.status(200).json({ success: true, data: user });
  });

  static updateUserStatus = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const { isActive } = req.body;
    const user = await UserService.updateUserStatus(id, isActive);
    res.status(200).json({ success: true, data: user });
  });

  static updateUserRole = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const { role } = req.body;
    const user = await UserService.updateUserRole(id, role);
    res.status(200).json({ success: true, data: user });
  });

  static deleteUser = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    await UserService.deleteUser(id);
    res.status(200).json({ success: true, message: 'User soft-deleted successfully' });
  });
}
