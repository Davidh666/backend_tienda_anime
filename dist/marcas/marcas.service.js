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
exports.MarcasService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const marca_entity_1 = require("./entities/marca.entity");
let MarcasService = class MarcasService {
    marcasRepository;
    constructor(marcasRepository) {
        this.marcasRepository = marcasRepository;
    }
    async create(dto) {
        if (await this.marcasRepository.findOneBy({ nombre: dto.nombre.trim() })) {
            throw new common_1.ConflictException('Ya existe una marca con ese nombre');
        }
        return this.marcasRepository.save(this.marcasRepository.create({
            nombre: dto.nombre.trim(),
            tipo: dto.tipo ?? 'FRANQUICIA',
            estado: dto.estado ?? true,
        }));
    }
    findAll() {
        return this.marcasRepository.find({ order: { nombre: 'ASC' } });
    }
    async findOne(id) {
        const marca = await this.marcasRepository.findOneBy({ id });
        if (!marca)
            throw new common_1.NotFoundException('La marca no existe');
        return marca;
    }
    async update(id, dto) {
        const marca = await this.findOne(id);
        if (dto.nombre && dto.nombre.trim() !== marca.nombre) {
            const duplicate = await this.marcasRepository.findOneBy({
                nombre: dto.nombre.trim(),
            });
            if (duplicate)
                throw new common_1.ConflictException('Ya existe una marca con ese nombre');
        }
        Object.assign(marca, dto, dto.nombre ? { nombre: dto.nombre.trim() } : {});
        return this.marcasRepository.save(marca);
    }
    async remove(id) {
        const marca = await this.findOne(id);
        await this.marcasRepository.remove(marca);
    }
};
exports.MarcasService = MarcasService;
exports.MarcasService = MarcasService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(marca_entity_1.Marca)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], MarcasService);
//# sourceMappingURL=marcas.service.js.map