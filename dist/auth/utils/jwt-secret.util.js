"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getJwtSecret = getJwtSecret;
function getJwtSecret(configService) {
    const secret = configService.get('JWT_SECRET') ??
        configService.getOrThrow('JWT_TOKEN');
    if (secret.length < 32) {
        throw new Error('JWT_SECRET must contain at least 32 characters');
    }
    return secret;
}
//# sourceMappingURL=jwt-secret.util.js.map