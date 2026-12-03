import { DataSource, Repository } from 'typeorm';
import { Compra } from './entities/compra.entity';
import { CreateCompraDto } from './dto/create-compra.dto';
export declare class ComprasService {
    private readonly comprasRepository;
    private readonly dataSource;
    constructor(comprasRepository: Repository<Compra>, dataSource: DataSource);
    create(dto: CreateCompraDto, usuarioId: number): Promise<Compra>;
    findAll(): Promise<Compra[]>;
    findOne(id: number): Promise<Compra>;
    cancel(id: number): Promise<Compra>;
    private findOneWith;
}
