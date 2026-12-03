import { DetalleVenta } from "./entities/detalle_venta.entity";
import { Repository } from "typeorm";
import { CreateDetalleVentaDto } from "./dto/create-detalle_venta.dto";
import { UpdateDetalleVentaDto } from "./dto/update-detalle_venta.dto";
export declare class DetalleVentasService {
    private detalleVentasRepository;
    constructor(detalleVentasRepository: Repository<DetalleVenta>);
    create(createDetalleVentaDto: CreateDetalleVentaDto): Promise<DetalleVenta>;
    findAll(): Promise<DetalleVenta[]>;
    findOne(id: number): Promise<DetalleVenta>;
    update(id: number, updateDetalleVentaDto: UpdateDetalleVentaDto): Promise<DetalleVenta>;
    remove(id: number): Promise<DetalleVenta>;
}
