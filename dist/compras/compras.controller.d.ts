import type { Request } from 'express';
import type { Usuario } from '../usuarios/entities/usuario.entity';
import { CreateCompraDto } from './dto/create-compra.dto';
import { UpdateCompraEstadoDto } from './dto/update-compra-estado.dto';
import { ComprasService } from './compras.service';
type AuthenticatedRequest = Request & {
    user: Usuario;
};
export declare class ComprasController {
    private readonly comprasService;
    constructor(comprasService: ComprasService);
    create(dto: CreateCompraDto, request: AuthenticatedRequest): Promise<import("./entities/compra.entity").Compra>;
    findAll(): Promise<import("./entities/compra.entity").Compra[]>;
    findOne(id: number): Promise<import("./entities/compra.entity").Compra>;
    updateEstado(id: number, _dto: UpdateCompraEstadoDto): Promise<import("./entities/compra.entity").Compra>;
}
export {};
