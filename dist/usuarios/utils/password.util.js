"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isBcryptHash = isBcryptHash;
function isBcryptHash(value) {
    return /^\$2[aby]\$\d{2}\$/.test(value);
}
//# sourceMappingURL=password.util.js.map