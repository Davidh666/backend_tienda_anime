"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthModule = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const auth_service_1 = require("./auth.service");
const auth_controller_1 = require("./auth.controller");
const config_1 = require("@nestjs/config");
const usuarios_module_1 = require("../usuarios/usuarios.module");
const passport_1 = require("@nestjs/passport");
const jwt_1 = require("@nestjs/jwt");
const jwt_strategy_1 = require("./strategies/jwt.strategy");
const jwt_auth_guard_1 = require("./guards/jwt-auth.guard");
const roles_guard_1 = require("./guards/roles.guard");
const jwt_secret_util_1 = require("./utils/jwt-secret.util");
const jwtExpirationMultipliers = {
    s: 1,
    m: 60,
    h: 60 * 60,
    d: 24 * 60 * 60,
};
function parseJwtExpiration(value) {
    const match = /^([1-9]\d*)(s|m|h|d)$/.exec(value);
    if (!match) {
        throw new Error('JWT_TOKEN_EXPIRATION must be a positive duration such as 60s, 15m, 1h, or 7d');
    }
    const durationInSeconds = Number(match[1]) * jwtExpirationMultipliers[match[2]];
    if (!Number.isSafeInteger(durationInSeconds)) {
        throw new Error('JWT_TOKEN_EXPIRATION is outside the supported range');
    }
    return durationInSeconds;
}
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            usuarios_module_1.UsuariosModule,
            passport_1.PassportModule.register({}),
            jwt_1.JwtModule.registerAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (configService) => ({
                    secret: (0, jwt_secret_util_1.getJwtSecret)(configService),
                    signOptions: {
                        expiresIn: parseJwtExpiration(configService.get('JWT_TOKEN_EXPIRATION') ?? '8h'),
                    },
                }),
            }),
        ],
        controllers: [auth_controller_1.AuthController],
        providers: [
            auth_service_1.AuthService,
            jwt_strategy_1.JwtStrategy,
            {
                provide: core_1.APP_GUARD,
                useClass: jwt_auth_guard_1.JwtAuthGuard,
            },
            {
                provide: core_1.APP_GUARD,
                useClass: roles_guard_1.RolesGuard,
            },
        ],
    })
], AuthModule);
//# sourceMappingURL=auth.module.js.map