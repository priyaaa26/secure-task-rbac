export enum Role {
  OWNER = 'OWNER',
  ADMIN = 'ADMIN',
  VIEWER = 'VIEWER',
}

export const roleHierarchy: Record<Role, Role[]> = {
  OWNER: [Role.OWNER, Role.ADMIN, Role.VIEWER],
  ADMIN: [Role.ADMIN, Role.VIEWER],
  VIEWER: [Role.VIEWER],
};
