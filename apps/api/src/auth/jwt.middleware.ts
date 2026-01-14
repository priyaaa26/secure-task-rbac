import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from './jwt.constants';
import { AuthUser } from './auth.types';

// Extend Request ONLY for internal use
export interface AuthRequest extends Request {
  user?: AuthUser;
}

// ✅ IMPORTANT: middleware signature uses Request, NOT AuthRequest
export function jwtMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    res.status(401).json({ message: 'Missing token' });
    return;
  }

  const token = authHeader.split(' ')[1];
  if (!token) {
    res.status(401).json({ message: 'Invalid token format' });
    return;
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as AuthUser;
    (req as AuthRequest).user = decoded; // attach user safely
    next();
  } catch {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
}
