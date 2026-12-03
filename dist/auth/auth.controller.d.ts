import { AuthService } from './auth.service';
import { AuthLoginDto } from './dto/auth-login.dto';
import { AuthLoginResponseDto } from './dto/auth-login-response.dto';
import { RegisterUsuarioDto } from '../usuarios/dto/register-usuario.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(authLoginDto: AuthLoginDto): Promise<AuthLoginResponseDto>;
    register(registerUsuarioDto: RegisterUsuarioDto): Promise<AuthLoginResponseDto>;
}
