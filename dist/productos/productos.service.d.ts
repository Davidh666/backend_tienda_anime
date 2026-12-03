import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { Producto } from './entities/producto.entity';
import { Categoria } from '../categorias/entities/categoria.entity';
import { Marca } from '../marcas/entities/marca.entity';
import { Repository } from 'typeorm';
import { DetalleVenta } from '../detalle_ventas/entities/detalle_venta.entity';
import { DetalleCompra } from '../compras/entities/detalle-compra.entity';
export declare class ProductosService {
    private productosRepository;
    private categoriasRepository;
    private marcasRepository;
    private detalleVentasRepository;
    private detalleComprasRepository;
    constructor(productosRepository: Repository<Producto>, categoriasRepository: Repository<Categoria>, marcasRepository: Repository<Marca>, detalleVentasRepository: Repository<DetalleVenta>, detalleComprasRepository: Repository<DetalleCompra>);
    create(createProductoDto: CreateProductoDto): Promise<Producto>;
    findAll(categoriaFilter?: string, marcaFilter?: string): Promise<Producto[]>;
    findOne(id: number): Promise<Producto>;
    update(id: number, updateProductoDto: UpdateProductoDto): Promise<Producto>;
    remove(id: number): Promise<Producto>;
    private saveProduct;
    private isDuplicateCodeViolation;
    private parseFilter;
}
