import { Response, NextFunction } from 'express';
import { Role } from '../auth/roles';
import { AuthRequest } from '../auth/jwt.middleware';

const roleHierarchy: Record<Role, number> = {
  [Role.OWNER]: 3,
  [Role.ADMIN]: 2,
  [Role.VIEWER]: 1,
};

export function rbacGuard(allowedRoles: Role[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    const user = req.user;

    if (!user) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    // ✅ NOW FULLY TYPE-SAFE — NO CASTS NEEDED
    const userRank = roleHierarchy[user.role];

    const allowedRank = Math.max(
      ...allowedRoles.map((r) => roleHierarchy[r])
    );

    if (userRank >= allowedRank) {
      return next();
    }

    return res.status(403).json({ message: 'Forbidden' });
  };
}
