import { Producto } from "../../productos/entities/producto.entity";
export declare class Categoria {
    id: number;
    nombre: string;
    descripcion: string;
    estado: boolean;
    productos: Producto[];
    fechaCreacion: Date;
    fechaModificacion: Date;
    fechaEliminacion: Date;
}
