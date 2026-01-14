import bcrypt from 'bcryptjs';

export const users = [
  {
    id: 1,
    email: 'owner@test.com',
    passwordHash: bcrypt.hashSync('owner123', 10),
    role: 'OWNER',
    orgId: 1,
  },
  {
    id: 2,
    email: 'admin@test.com',
    passwordHash: bcrypt.hashSync('admin123', 10),
    role: 'ADMIN',
    orgId: 1,
  },
  {
    id: 3,
    email: 'viewer@test.com',
    passwordHash: bcrypt.hashSync('viewer123', 10),
    role: 'VIEWER',
    orgId: 2,
  },
];
