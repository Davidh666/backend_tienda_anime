import { CreateMarcaDto } from './dto/create-marca.dto';
import { UpdateMarcaDto } from './dto/update-marca.dto';
import { MarcasService } from './marcas.service';
export declare class MarcasController {
    private readonly marcasService;
    constructor(marcasService: MarcasService);
    create(dto: CreateMarcaDto): Promise<import("./entities/marca.entity").Marca>;
    findAll(): Promise<import("./entities/marca.entity").Marca[]>;
    findOne(id: number): Promise<import("./entities/marca.entity").Marca>;
    update(id: number, dto: UpdateMarcaDto): Promise<import("./entities/marca.entity").Marca>;
    remove(id: number): Promise<void>;
}
