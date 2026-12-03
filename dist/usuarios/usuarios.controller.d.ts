import { UsuariosService } from './usuarios.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { RegisterUsuarioDto } from './dto/register-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { CreateClientePerfilDto } from './dto/create-cliente-perfil.dto';
export declare class UsuariosController {
    private readonly usuariosService;
    constructor(usuariosService: UsuariosService);
    register(registerUsuarioDto: RegisterUsuarioDto): Promise<import("./entities/usuario.entity").Usuario>;
    createAdministrator(createUsuarioDto: CreateUsuarioDto): Promise<import("./entities/usuario.entity").Usuario>;
    findClients(): Promise<import("./entities/usuario.entity").Usuario[]>;
    createClientProfile(createClientePerfilDto: CreateClientePerfilDto): Promise<import("./entities/usuario.entity").Usuario>;
    findAll(): Promise<import("./entities/usuario.entity").Usuario[]>;
    findOne(id: string): Promise<import("./entities/usuario.entity").Usuario>;
    update(id: string, updateUsuarioDto: UpdateUsuarioDto): Promise<import("./entities/usuario.entity").Usuario>;
    remove(id: string): Promise<import("./entities/usuario.entity").Usuario>;
}
