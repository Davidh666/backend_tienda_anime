export declare class CreateProductoDto {
    codigo: string;
    readonly nombre: string;
    readonly descripcion: string;
    readonly precioVenta: number;
    readonly precioCompra: number;
    readonly stock: number;
    readonly imagenUrl: string;
    readonly categoriaId: number;
    readonly marcaId?: number | null;
    readonly estado: boolean;
}
