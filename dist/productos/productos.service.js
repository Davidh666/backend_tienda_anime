"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductosService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const producto_entity_1 = require("./entities/producto.entity");
const categoria_entity_1 = require("../categorias/entities/categoria.entity");
const marca_entity_1 = require("../marcas/entities/marca.entity");
const typeorm_2 = require("typeorm");
const detalle_venta_entity_1 = require("../detalle_ventas/entities/detalle_venta.entity");
const detalle_compra_entity_1 = require("../compras/entities/detalle-compra.entity");
let ProductosService = class ProductosService {
    productosRepository;
    categoriasRepository;
    marcasRepository;
    detalleVentasRepository;
    detalleComprasRepository;
    constructor(productosRepository, categoriasRepository, marcasRepository, detalleVentasRepository, detalleComprasRepository) {
        this.productosRepository = productosRepository;
        this.categoriasRepository = categoriasRepository;
        this.marcasRepository = marcasRepository;
        this.detalleVentasRepository = detalleVentasRepository;
        this.detalleComprasRepository = detalleComprasRepository;
    }
    async create(createProductoDto) {
        const codigo = createProductoDto.codigo.trim();
        const productoExistente = await this.productosRepository.findOneBy({
            codigo,
        });
        if (productoExistente) {
            throw new common_1.ConflictException('El código del producto ya está registrado');
        }
        const categoria = await this.categoriasRepository.findOneBy({
            id: createProductoDto.categoriaId,
        });
        if (!categoria) {
            throw new common_1.NotFoundException('La categoría especificada no existe');
        }
        if (createProductoDto.marcaId) {
            const marca = await this.marcasRepository.findOneBy({
                id: createProductoDto.marcaId,
                estado: true,
            });
            if (!marca) {
                throw new common_1.NotFoundException('La marca especificada no existe o está inactiva');
            }
        }
        const producto = this.productosRepository.create(createProductoDto);
        producto.codigo = codigo;
        return this.saveProduct(producto);
    }
    async findAll(categoriaFilter, marcaFilter) {
        const categoriaId = this.parseFilter(categoriaFilter, 'categoría');
        const marcaId = this.parseFilter(marcaFilter, 'marca');
        return this.productosRepository.find({
            where: {
                ...(categoriaId === undefined ? {} : { categoriaId }),
                ...(marcaId === undefined ? {} : { marcaId }),
            },
            relations: { categoria: true, marca: true },
            order: { nombre: 'ASC' },
        });
    }
    async findOne(id) {
        const producto = await this.productosRepository.findOne({
            where: { id },
            relations: { categoria: true, marca: true },
        });
        if (!producto)
            throw new common_1.NotFoundException('El Producto no existe');
        return producto;
    }
    async update(id, updateProductoDto) {
        const producto = await this.findOne(id);
        if (updateProductoDto.codigo !== undefined) {
            const codigo = updateProductoDto.codigo.trim();
            const existingProduct = await this.productosRepository.findOneBy({
                codigo,
            });
            if (existingProduct && existingProduct.id !== id) {
                throw new common_1.ConflictException('El código del producto ya está registrado');
            }
            updateProductoDto.codigo = codigo;
        }
        if (updateProductoDto.categoriaId !== undefined) {
            const categoria = await this.categoriasRepository.findOneBy({
                id: updateProductoDto.categoriaId,
            });
            if (!categoria) {
                throw new common_1.NotFoundException('La categoría especificada no existe');
            }
        }
        if (updateProductoDto.marcaId) {
            const marca = await this.marcasRepository.findOneBy({
                id: updateProductoDto.marcaId,
                estado: true,
            });
            if (!marca) {
                throw new common_1.NotFoundException('La marca especificada no existe o está inactiva');
            }
        }
        Object.assign(producto, updateProductoDto);
        return this.saveProduct(producto);
    }
    async remove(id) {
        const producto = await this.findOne(id);
        const [saleDetail, purchaseDetail] = await Promise.all([
            this.detalleVentasRepository.findOneBy({ productoId: id }),
            this.detalleComprasRepository.findOneBy({ productoId: id }),
        ]);
        if (saleDetail || purchaseDetail) {
            throw new common_1.ConflictException('No se puede eliminar un producto con movimientos asociados; desactívalo para conservar el historial');
        }
        return this.productosRepository.remove(producto);
    }
    async saveProduct(producto) {
        try {
            return await this.productosRepository.save(producto);
        }
        catch (error) {
            if (this.isDuplicateCodeViolation(error)) {
                throw new common_1.ConflictException('El código del producto ya está registrado');
            }
            throw error;
        }
    }
    isDuplicateCodeViolation(error) {
        if (!(error instanceof typeorm_2.QueryFailedError))
            return false;
        const driverError = error.driverError;
        if (typeof driverError !== 'object' || driverError === null)
            return false;
        if (!('code' in driverError) || driverError.code !== '23505')
            return false;
        const constraint = 'constraint' in driverError && typeof driverError.constraint === 'string'
            ? driverError.constraint
            : '';
        const detail = 'detail' in driverError && typeof driverError.detail === 'string'
            ? driverError.detail
            : '';
        return `${constraint} ${detail}`.toLowerCase().includes('codigo');
    }
    parseFilter(value, label) {
        if (value === undefined)
            return undefined;
        if (!/^[1-9]\d*$/.test(value)) {
            throw new common_1.BadRequestException(`El filtro de ${label} debe ser un ID entero positivo`);
        }
        const parsed = Number(value);
        if (!Number.isSafeInteger(parsed)) {
            throw new common_1.BadRequestException(`El filtro de ${label} debe ser un ID entero válido`);
        }
        return parsed;
    }
};
exports.ProductosService = ProductosService;
exports.ProductosService = ProductosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(producto_entity_1.Producto)),
    __param(1, (0, typeorm_1.InjectRepository)(categoria_entity_1.Categoria)),
    __param(2, (0, typeorm_1.InjectRepository)(marca_entity_1.Marca)),
    __param(3, (0, typeorm_1.InjectRepository)(detalle_venta_entity_1.DetalleVenta)),
    __param(4, (0, typeorm_1.InjectRepository)(detalle_compra_entity_1.DetalleCompra)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], ProductosService);
//# sourceMappingURL=productos.service.js.map