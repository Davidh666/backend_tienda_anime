import { Repository } from 'typeorm';
import { CreateMarcaDto } from './dto/create-marca.dto';
import { UpdateMarcaDto } from './dto/update-marca.dto';
import { Marca } from './entities/marca.entity';
export declare class MarcasService {
    private readonly marcasRepository;
    constructor(marcasRepository: Repository<Marca>);
    create(dto: CreateMarcaDto): Promise<Marca>;
    findAll(): Promise<Marca[]>;
    findOne(id: number): Promise<Marca>;
    update(id: number, dto: UpdateMarcaDto): Promise<Marca>;
    remove(id: number): Promise<void>;
}
