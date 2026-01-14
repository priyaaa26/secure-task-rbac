import { Request, Response } from 'express';
import { auditLogs } from './audit.logger';

export const getAuditLogs = (req: Request, res: Response) => {
  const user = req.user;

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  if (user.role === 'VIEWER') {
    return res.status(403).json({ message: 'Forbidden' });
  }

  res.json(auditLogs);
};
