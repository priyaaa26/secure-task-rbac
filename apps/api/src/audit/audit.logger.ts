export interface AuditLog {
  userId: number;
  role: string;
  action: string;
  resource: string;
  timestamp: string;
  result: 'SUCCESS' | 'DENIED';
}

export const auditLogs: AuditLog[] = [];

export function logAudit(entry: AuditLog) {
  auditLogs.push(entry);
  console.log('[AUDIT]', entry);
}
