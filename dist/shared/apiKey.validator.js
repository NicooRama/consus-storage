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
exports.apiKeyValidator = void 0;
const config_1 = require("../core/config");
const storage_error_1 = require("../core/storage.error");
exports.apiKeyValidator = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    if (req.headers['x-api-key'] === config_1.config.apiKey) {
        return next();
    }
    return next(new storage_error_1.StorageError(401, 'x-api-key not provided or invalid', "Unauthorized"));
});
//# sourceMappingURL=apiKey.validator.js.map