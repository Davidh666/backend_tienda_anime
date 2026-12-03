import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { CreateClientePerfilDto } from './dto/create-cliente-perfil.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { Usuario } from './entities/usuario.entity';
import { Repository } from 'typeorm';
import type { UserRole } from '../auth/interfaces/user-role.interface';
export declare class UsuariosService {
    private usuariosRepository;
    constructor(usuariosRepository: Repository<Usuario>);
    create(createUsuarioDto: CreateUsuarioDto, assignedRole?: UserRole): Promise<Usuario>;
    findClients(): Promise<Usuario[]>;
    createClientProfile(createClientePerfilDto: CreateClientePerfilDto): Promise<Usuario>;
    private generateUniqueClientUsername;
    findAll(): Promise<Usuario[]>;
    findOne(id: number): Promise<Usuario>;
    update(id: number, updateUsuarioDto: UpdateUsuarioDto): Promise<Usuario>;
    remove(id: number): Promise<Usuario>;
    validate(usuarioStr: string, claveStr: string): Promise<Pick<Usuario, 'id' | 'usuario' | 'nombreCompleto' | 'rol' | 'estado'>>;
    private migrateLegacyPassword;
}
