import { UsuariosService } from '../usuarios/usuarios.service';
import { JwtService } from '@nestjs/jwt';
import { AuthLoginDto } from './dto/auth-login.dto';
import { JwtPayload } from './interfaces/jwt-payload.interface';
import { Usuario } from '../usuarios/entities/usuario.entity';
import { RegisterUsuarioDto } from '../usuarios/dto/register-usuario.dto';
import { AuthLoginResponseDto } from './dto/auth-login-response.dto';
export declare class AuthService {
    private usuarioService;
    private jwtService;
    constructor(usuarioService: UsuariosService, jwtService: JwtService);
    login(authLoginDto: AuthLoginDto): Promise<AuthLoginResponseDto>;
    register(registerUsuarioDto: RegisterUsuarioDto): Promise<AuthLoginResponseDto>;
    private createSession;
    getAccessToken(payload: JwtPayload): Promise<string>;
    verifyPayload(payload: JwtPayload): Promise<Usuario>;
}
