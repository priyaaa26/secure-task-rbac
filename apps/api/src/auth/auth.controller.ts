import { Request, Response } from 'express';
import { authenticateUser } from './auth.service';

export const login = (req: Request, res: Response) => {
  const { email, password } = req.body;

  const token = authenticateUser(email, password);
  if (!token) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  res.json({ token });
};
