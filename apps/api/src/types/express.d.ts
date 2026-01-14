import 'express';

declare global {
  namespace Express {
    interface UserPayload {
      id: number;
      role: 'OWNER' | 'ADMIN' | 'VIEWER';
      orgId: number;
    }

    interface Request {
      user?: UserPayload;
    }
  }
}

export {};
