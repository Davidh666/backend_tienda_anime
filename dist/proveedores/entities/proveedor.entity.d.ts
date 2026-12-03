import { Compra } from '../../compras/entities/compra.entity';
export declare class Proveedor {
    id: number;
    nombre: string;
    nitRuc: string | null;
    telefono: string | null;
    email: string | null;
    direccion: string | null;
    estado: boolean;
    compras: Compra[];
}
