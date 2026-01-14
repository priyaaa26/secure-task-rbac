import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { users } from '../users/users.data';
import { JWT_SECRET } from './jwt.constants';

export const authenticateUser = (email: string, password: string) => {
  const user = users.find((u) => u.email === email);
  if (!user) return null;

  const valid = bcrypt.compareSync(password, user.passwordHash);
  if (!valid) return null;

  return jwt.sign(
    {
      id: user.id,
      role: user.role,
      orgId: user.orgId,
    },
    JWT_SECRET,
    { expiresIn: '1h' }
  );
};
