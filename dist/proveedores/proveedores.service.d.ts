import { Repository } from 'typeorm';
import { Compra } from '../compras/entities/compra.entity';
import { CreateProveedorDto } from './dto/create-proveedor.dto';
import { UpdateProveedorDto } from './dto/update-proveedor.dto';
import { Proveedor } from './entities/proveedor.entity';
export declare class ProveedoresService {
    private readonly proveedoresRepository;
    private readonly comprasRepository;
    constructor(proveedoresRepository: Repository<Proveedor>, comprasRepository: Repository<Compra>);
    create(dto: CreateProveedorDto): Promise<Proveedor>;
    findAll(): Promise<Proveedor[]>;
    findOne(id: number): Promise<Proveedor>;
    update(id: number, dto: UpdateProveedorDto): Promise<Proveedor>;
    remove(id: number): Promise<void>;
}
