import type { UserRole } from '../interfaces/user-role.interface';
export declare const ROLES_KEY = "roles";
export declare const Roles: (...roles: UserRole[]) => import("@nestjs/common", { with: { "resolution-mode": "import" } }).CustomDecorator<string>;
