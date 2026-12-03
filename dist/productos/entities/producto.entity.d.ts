import { Categoria } from "../../categorias/entities/categoria.entity";
import { Marca } from "../../marcas/entities/marca.entity";
export declare class Producto {
    id: number;
    codigo: string;
    nombre: string;
    descripcion: string;
    precioVenta: number;
    precioCompra: number | null;
    stock: number;
    imagenUrl: string;
    categoriaId: number;
    marcaId: number | null;
    estado: boolean;
    categoria: Categoria;
    marca: Marca | null;
}
