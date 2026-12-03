import { MetodoPago } from '../entities/venta.entity';
export declare class CreateVentaItemDto {
    productoId: number;
    cantidad: number;
}
export declare class CreateVentaDto {
    clienteId: number;
    metodoPago: MetodoPago;
    montoRecibido: number;
    cambio: number;
    items: CreateVentaItemDto[];
}
