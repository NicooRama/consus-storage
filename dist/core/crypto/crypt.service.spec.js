"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const crypt_service_1 = require("./crypt.service");
const password = 'Test-password';
const newRandomPassword = 'sarasa12345';
let crypted = '';
beforeEach(() => __awaiter(void 0, void 0, void 0, function* () {
    crypted = yield crypt_service_1.cryptPassword(password);
}));
describe('Crypt Service', () => {
    test('try to crypt some password', () => __awaiter(void 0, void 0, void 0, function* () {
        expect(crypted).toBeTruthy();
    }));
    test('check compare password', () => __awaiter(void 0, void 0, void 0, function* () {
        const result = yield crypt_service_1.comparePassword(password, crypted);
        expect(result).toBeTruthy();
    }));
    test('Compare not true password', () => __awaiter(void 0, void 0, void 0, function* () {
        const result = yield crypt_service_1.comparePassword(newRandomPassword, crypted);
        expect(result).toBeFalsy();
    }));
    test('check crypted strings are diferent', () => __awaiter(void 0, void 0, void 0, function* () {
        const newCrypted = yield crypt_service_1.cryptPassword(newRandomPassword);
        expect(newCrypted).not.toBe(crypted);
    }));
});
//# sourceMappingURL=crypt.service.spec.js.map