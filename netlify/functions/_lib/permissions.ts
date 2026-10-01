import { JwtPayload } from './auth';

export type UserRole = 'PUBLIC' | 'CADET' | 'INSTRUCTOR' | 'ADMIN';

const ROLE_HIERARCHY: Record<UserRole, number> = {
  'PUBLIC': 0,
  'CADET': 1,
  'INSTRUCTOR': 2,
  'ADMIN': 3
};

export function hasRequiredRole(user: JwtPayload | null, requiredRole: UserRole): boolean {
  if (!user) {
    return requiredRole === 'PUBLIC';
  }
  const userLevel = ROLE_HIERARCHY[user.role] || 0;
  const requiredLevel = ROLE_HIERARCHY[requiredRole] || 0;
  return userLevel >= requiredLevel;
}

export function assertPermission(user: JwtPayload | null, requiredRole: UserRole): void {
  if (!hasRequiredRole(user, requiredRole)) {
    throw new Error(`Unauthorized: Role '${user?.role || 'PUBLIC'}' does not meet required '${requiredRole}' permission level.`);
  }
}
