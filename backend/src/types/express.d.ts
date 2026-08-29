import { UserRole } from './common';

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
        role: UserRole;
      };
      file?: Multer.File;
      files?: Multer.File[];
    }
  }
}
