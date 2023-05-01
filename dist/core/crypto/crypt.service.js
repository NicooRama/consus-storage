"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.comparePassword = exports.cryptPassword = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const BCRYPT_SALT_ROUNDS = 10;
exports.cryptPassword = (password) => {
    return bcrypt_1.default
        .hash(password, BCRYPT_SALT_ROUNDS)
        .then((hash, err) => {
        if (err) {
            console.error(err);
        }
        return hash;
    })
        .catch((err) => {
        console.error(err);
    });
};
exports.comparePassword = (plainPass, hashword) => {
    return bcrypt_1.default
        .compare(plainPass, hashword)
        .then((password) => {
        return password;
    })
        .catch((err) => {
        console.error(err);
    });
};
//# sourceMappingURL=crypt.service.js.map