import { PrismaClient, UserRole, Prisma } from '@prisma/client';
import { AppError } from '../../middleware/errorHandler';
import { prisma } from '../../config/database';
import { uploadToCloudinary, deleteFromCloudinary } from '../../config/cloudinary';

export class UserService {
  static async getProfile(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { addresses: true },
    });

    if (!user) throw new AppError(404, 'User not found', 'NOT_FOUND');

    const { password, refreshToken, emailVerifyToken, passwordResetToken, ...profile } = user;
    return profile;
  }

  static async updateProfile(userId: string, input: any) {
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: input,
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        phone: true,
        avatar: true,
        updatedAt: true,
      },
    });
    return updatedUser;
  }

  static async updateAvatar(userId: string, file: Express.Multer.File) {
    // Get current user to check for existing avatar
    const currentUser = await prisma.user.findUnique({
      where: { id: userId },
      select: { avatar: true },
    });

    // Delete old avatar from Cloudinary if exists
    if (currentUser?.avatar) {
      const publicId = currentUser.avatar.split('/').pop()?.split('.')[0];
      if (publicId) {
        try {
          await deleteFromCloudinary(`avatars/${publicId}`);
        } catch {
          // Ignore deletion errors for old avatars
        }
      }
    }

    // Upload new avatar to Cloudinary
    const result = await uploadToCloudinary(file.buffer, 'avatars');

    const user = await prisma.user.update({
      where: { id: userId },
      data: { avatar: result.secure_url },
      select: { id: true, avatar: true },
    });

    return user;
  }

  static async removeAvatar(userId: string) {
    // Add Cloudinary deletion logic here if necessary
    await prisma.user.update({
      where: { id: userId },
      data: { avatar: null },
    });
  }

  static async getAddresses(userId: string) {
    return prisma.address.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  static async addAddress(userId: string, input: any) {
    if (input.isDefault) {
      await prisma.address.updateMany({
        where: { userId, isDefault: true },
        data: { isDefault: false },
      });
    }

    return prisma.address.create({
      data: { ...input, userId },
    });
  }

  static async updateAddress(userId: string, addressId: string, input: any) {
    const address = await prisma.address.findFirst({
      where: { id: addressId, userId },
    });

    if (!address) throw new AppError(404, 'Address not found', 'NOT_FOUND');

    if (input.isDefault) {
      await prisma.address.updateMany({
        where: { userId, isDefault: true, id: { not: addressId } },
        data: { isDefault: false },
      });
    }

    return prisma.address.update({
      where: { id: addressId },
      data: input,
    });
  }

  static async deleteAddress(userId: string, addressId: string) {
    const address = await prisma.address.findFirst({
      where: { id: addressId, userId },
    });

    if (!address) throw new AppError(404, 'Address not found', 'NOT_FOUND');

    await prisma.address.delete({ where: { id: addressId } });

    if (address.isDefault) {
      const anotherAddress = await prisma.address.findFirst({ where: { userId } });
      if (anotherAddress) {
        await prisma.address.update({
          where: { id: anotherAddress.id },
          data: { isDefault: true },
        });
      }
    }
  }

  static async setDefaultAddress(userId: string, addressId: string) {
    const address = await prisma.address.findFirst({
      where: { id: addressId, userId },
    });

    if (!address) throw new AppError(404, 'Address not found', 'NOT_FOUND');

    await prisma.address.updateMany({
      where: { userId, isDefault: true },
      data: { isDefault: false },
    });

    return prisma.address.update({
      where: { id: addressId },
      data: { isDefault: true },
    });
  }

  static async getAllUsers(params: any) {
    const { page, limit, search, role, isActive } = params;
    const skip = (page - 1) * limit;

    const where: Prisma.UserWhereInput = {};
    if (search) {
      where.OR = [
        { firstName: { contains: search, mode: 'insensitive' } },
        { lastName: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
      ];
    }
    if (role) where.role = role as UserRole;
    if (isActive !== undefined) where.isActive = isActive === 'true';

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip,
        take: Number(limit),
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          role: true,
          isActive: true,
          createdAt: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.user.count({ where }),
    ]);

    return { users, total, page: Number(page), limit: Number(limit) };
  }

  static async getUserById(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { addresses: true, loginHistory: { take: 5, orderBy: { createdAt: 'desc' } } },
    });

    if (!user) throw new AppError(404, 'User not found', 'NOT_FOUND');
    const { password, refreshToken, ...publicData } = user;
    return publicData;
  }

  static async updateUserStatus(userId: string, isActive: boolean) {
    return prisma.user.update({
      where: { id: userId },
      data: { isActive },
      select: { id: true, isActive: true },
    });
  }

  static async updateUserRole(userId: string, role: UserRole) {
    return prisma.user.update({
      where: { id: userId },
      data: { role },
      select: { id: true, role: true },
    });
  }

  static async deleteUser(userId: string) {
    return prisma.user.update({
      where: { id: userId },
      data: { deletedAt: new Date(), isActive: false },
    });
  }

  static async getLoginHistory(userId: string) {
    return prisma.loginHistory.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 20,
    });
  }
}
