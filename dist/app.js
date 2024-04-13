"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    Object.defineProperty(o, k2, { enumerable: true, get: function() { return m[k]; } });
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.server = exports.app = void 0;
const express_1 = __importDefault(require("express"));
const compression_1 = __importDefault(require("compression"));
const body_parser_1 = __importDefault(require("body-parser"));
const cors_1 = __importDefault(require("cors"));
const swaggerUi = __importStar(require("swagger-ui-express"));
const config_1 = require("./core/config");
const logger_1 = require("./core/logger");
const node_core_1 = require("@consus/node-core");
const node_core_2 = require("@consus/node-core");
const error_middleware_1 = require("./core/error.middleware");
const storage_router_1 = require("./storage/storage.router");
const apiKey_validator_1 = require("./shared/apiKey.validator");
const swagger_1 = require("./swagger/swagger");
const mongo_1 = require("./core/mongo");
const local_service_1 = require("./storage/providers/local/local.service");
const baseUrl = '/storage';
const apiBaseUrl = `${baseUrl}/api`;
exports.app = express_1.default();
exports.app.use(baseUrl, express_1.default.static(config_1.config.rootPath));
mongo_1.connectToMongo();
exports.app.use(cors_1.default({ credentials: true, origin: true, exposedHeaders: 'X-Total-Count' }));
exports.app.use(compression_1.default());
exports.app.use(body_parser_1.default.urlencoded({ extended: false }));
exports.app.use(body_parser_1.default.json({ limit: '50mb' }));
exports.app.use(node_core_1.logId);
exports.app.use(apiKey_validator_1.apiKeyValidator);
exports.app.use(`${apiBaseUrl}/documentation`, swaggerUi.serve, swaggerUi.setup(swagger_1.swaggerDefinition));
// app.use('/api/storage', storageRouter(new GoogleDriveService()));
exports.app.use(`${apiBaseUrl}/storage`, storage_router_1.storageRouter(new local_service_1.LocalStorageService()));
exports.app.get(`${apiBaseUrl}/health`, (_, res) => {
    res.json({ status: "UP" });
});
exports.app.use(node_core_2.createErrorHandlerMiddleware(logger_1.logger));
exports.app.use(error_middleware_1.createStorageErrorHandler(logger_1.logger));
exports.server = exports.app.listen(config_1.config.port, () => {
    logger_1.logger.info(`Storage API listening`, {
        action: 'SERVER_START',
        result: node_core_1.Result.SUCCESS,
        params: {
            mode: process.env.NODE_ENV || 'development',
            port: config_1.config.port,
            rootPath: config_1.config.rootPath,
        }
    });
});
//# sourceMappingURL=app.js.map