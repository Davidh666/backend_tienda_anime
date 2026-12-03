import { Venta } from '../../ventas/entities/venta.entity';
import type { UserRole } from '../../auth/interfaces/user-role.interface';
export declare class Usuario {
    id: number;
    usuario: string;
    clave: string | null;
    nombreCompleto: string;
    rol: UserRole;
    estado: boolean;
    nitCi: string | null;
    telefono: string | null;
    email: string | null;
    ventas: Venta[];
    ventasComoCliente: Venta[];
    hashPassword(): Promise<void>;
}
