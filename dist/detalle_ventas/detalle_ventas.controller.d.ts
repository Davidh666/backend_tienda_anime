import { DetalleVentasService } from './detalle_ventas.service';
import { CreateDetalleVentaDto } from './dto/create-detalle_venta.dto';
import { UpdateDetalleVentaDto } from './dto/update-detalle_venta.dto';
export declare class DetalleVentasController {
    private readonly detalleVentasService;
    constructor(detalleVentasService: DetalleVentasService);
    create(createDetalleVentaDto: CreateDetalleVentaDto): Promise<import("./entities/detalle_venta.entity").DetalleVenta>;
    findAll(): Promise<import("./entities/detalle_venta.entity").DetalleVenta[]>;
    findOne(id: string): Promise<import("./entities/detalle_venta.entity").DetalleVenta>;
    update(id: string, updateDetalleVentaDto: UpdateDetalleVentaDto): Promise<import("./entities/detalle_venta.entity").DetalleVenta>;
    remove(id: string): Promise<import("./entities/detalle_venta.entity").DetalleVenta>;
}
