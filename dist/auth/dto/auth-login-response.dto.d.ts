import type { UserRole } from '../interfaces/user-role.interface';
export declare class AuthLoginResponseDto {
    id: number;
    usuario: string;
    nombreCompleto: string;
    rol: UserRole;
    estado: boolean;
    accessToken: string;
    access_token: string;
}
