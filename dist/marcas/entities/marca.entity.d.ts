import { Producto } from '../../productos/entities/producto.entity';
export declare class Marca {
    id: number;
    nombre: string;
    tipo: string;
    estado: boolean;
    productos: Producto[];
}
