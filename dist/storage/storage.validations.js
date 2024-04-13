"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadBase64FileSchema = exports.uploadFileSchema = exports.listFolderFilesSchema = exports.createFolderSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.createFolderSchema = joi_1.default.object({
    name: joi_1.default.string().max(100).required(),
    path: joi_1.default.string().allow(''),
});
exports.listFolderFilesSchema = joi_1.default.object({
    path: joi_1.default.string().allow(''),
});
exports.uploadFileSchema = joi_1.default.object({
    name: joi_1.default.string().max(100).required(),
    url: joi_1.default.string().uri().required(),
    path: joi_1.default.string().allow(''),
});
exports.uploadBase64FileSchema = joi_1.default.object({
    name: joi_1.default.string().max(100).required(),
    data: joi_1.default.string().required().custom((value, helper) => {
        const fileRealLength = 3 * (value.length / 4);
        if ((fileRealLength / 1024 / 1024) > 5) {
            return helper.error("file.length");
        }
        else {
            return true;
        }
    }),
    path: joi_1.default.string().allow(''),
});
//# sourceMappingURL=storage.validations.js.map