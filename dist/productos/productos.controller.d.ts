import type { Request } from 'express';
import { ProductosService } from './productos.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import type { Usuario } from '../usuarios/entities/usuario.entity';
import { Producto } from './entities/producto.entity';
type AuthenticatedRequest = Request & {
    user: Usuario;
};
export declare class ProductosController {
    private readonly productosService;
    constructor(productosService: ProductosService);
    create(createProductoDto: CreateProductoDto): Promise<Producto>;
    findAll(request: AuthenticatedRequest, categoriaId?: string, marcaId?: string): Promise<(Producto | Omit<Producto, "precioCompra">)[]>;
    findOne(id: string, request: AuthenticatedRequest): Promise<Producto | Omit<Producto, "precioCompra">>;
    update(id: string, updateProductoDto: UpdateProductoDto): Promise<Producto>;
    remove(id: string): Promise<Producto>;
    private forCatalogRole;
}
export {};
