import { CreateProveedorDto } from './dto/create-proveedor.dto';
import { UpdateProveedorDto } from './dto/update-proveedor.dto';
import { ProveedoresService } from './proveedores.service';
export declare class ProveedoresController {
    private readonly proveedoresService;
    constructor(proveedoresService: ProveedoresService);
    create(dto: CreateProveedorDto): Promise<import("./entities/proveedor.entity").Proveedor>;
    findAll(): Promise<import("./entities/proveedor.entity").Proveedor[]>;
    findOne(id: number): Promise<import("./entities/proveedor.entity").Proveedor>;
    update(id: number, dto: UpdateProveedorDto): Promise<import("./entities/proveedor.entity").Proveedor>;
    remove(id: number): Promise<void>;
}
