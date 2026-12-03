export declare class CreateCompraItemDto {
    productoId: number;
    cantidad: number;
    costoUnitario: number;
}
export declare class CreateCompraDto {
    proveedorId: number;
    items: CreateCompraItemDto[];
}
