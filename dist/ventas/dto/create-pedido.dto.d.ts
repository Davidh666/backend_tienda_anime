import { CreateVentaItemDto } from './create-venta.dto';
import { MetodoPago } from '../entities/venta.entity';
export declare class CreatePedidoDto {
    metodoPago: MetodoPago;
    montoRecibido: number;
    cambio: number;
    items: CreateVentaItemDto[];
}
