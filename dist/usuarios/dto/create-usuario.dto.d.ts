import type { UserRole } from '../../auth/interfaces/user-role.interface';
export declare class CreateUsuarioDto {
    usuario: string;
    clave: string;
    nombreCompleto: string;
    rol: UserRole;
    estado?: boolean;
    nitCi?: string;
    telefono?: string;
    email?: string;
}
