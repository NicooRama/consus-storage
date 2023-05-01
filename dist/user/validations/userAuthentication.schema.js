"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userAuthenticationSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.userAuthenticationSchema = joi_1.default.object({
    username: joi_1.default.string().max(100).required,
    //todo: ver
    password: joi_1.default.string().max(16).required,
});
//# sourceMappingURL=userAuthentication.schema.js.map