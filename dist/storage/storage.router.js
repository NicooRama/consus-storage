"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.storageRouter = void 0;
const express_1 = require("express");
const node_core_1 = require("@consus/node-core");
const storage_validations_1 = require("./storage.validations");
const storage_controller_1 = require("./storage.controller");
exports.storageRouter = (storageService) => {
    const router = express_1.Router();
    const controller = storage_controller_1.StorageController(storageService);
    router.post('/folders', [node_core_1.validateBody(storage_validations_1.createFolderSchema)], controller.createFolder);
    router.post('/folders/files', [node_core_1.validateBody(storage_validations_1.listFolderFilesSchema)], controller.listFolderFiles);
    router.post('/files', [node_core_1.validateBody(storage_validations_1.uploadFileSchema)], controller.uploadFileByUrl);
    router.post('/files/base64', [node_core_1.validateBody(storage_validations_1.uploadBase64FileSchema)], controller.uploadFileByBase64);
    return router;
};
//# sourceMappingURL=storage.router.js.map