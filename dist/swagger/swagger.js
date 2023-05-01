"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.swaggerDefinition = void 0;
const swagger_server_1 = require("./swagger.server");
const storage_components_1 = require("../storage/swagger/storage.components");
const storage_paths_1 = require("../storage/swagger/storage.paths");
exports.swaggerDefinition = {
    openapi: '3.0.0',
    info: {
        title: 'Consus Storage API',
        description: 'Storage API that persist information in Google Drive',
        version: '1.0.0'
    },
    servers: swagger_server_1.servers,
    paths: Object.assign({}, storage_paths_1.storagePaths),
    components: {
        requestBodies: {
            CreateFolderRequestBody: storage_components_1.CreateFolderRequestBody,
            UploadMediaFileRequestBody: storage_components_1.UploadMediaFileRequestBody,
        }
    }
};
//# sourceMappingURL=swagger.js.map