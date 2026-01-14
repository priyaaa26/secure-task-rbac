import { Role } from './roles';

export interface AuthUser {
  id: number;
  role: Role;
  orgId: number;
}
