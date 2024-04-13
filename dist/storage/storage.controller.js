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
exports.StorageController = void 0;
const storage_interface_1 = require("./storage.interface");
const logger_1 = require("../core/logger");
const node_core_1 = require("@consus/node-core");
const provider_error_1 = require("../core/provider.error");
exports.StorageController = (storageService) => {
    const createFolder = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
        const { name, path } = req.body;
        logger_1.logger.info("Trying to create a new folder", {
            req,
            result: node_core_1.Result.IN_PROGRESS,
            params: { name, path }
        });
        let response;
        try {
            response = yield storageService.createFolder(name, path);
        }
        catch (e) {
            return next(new provider_error_1.ProviderError(storageService.keyName, e));
        }
        logger_1.logger.info(response.result === storage_interface_1.CreateFolderResult.CREATED ? "Folder created successfully" : "Folder not created because already exists", {
            req,
            result: node_core_1.Result.SUCCESS,
            params: { name, path }
        });
        res.status(response.result === storage_interface_1.CreateFolderResult.CREATED ? 201 : 200).json(response);
    });
    const uploadFileByBase64 = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
        const { name, path, data } = req.body;
        const dataParam = data.substring(0, 10) + '...';
        logger_1.logger.info("Trying to upload a file by base64", {
            req,
            result: node_core_1.Result.IN_PROGRESS,
            params: { name, path, data: dataParam }
        });
        let result;
        try {
            result = yield storageService.uploadMediaByBase64(name, path, data);
        }
        catch (e) {
            return next(e);
        }
        logger_1.logger.info("File upload by base64 successfully", {
            req,
            result: node_core_1.Result.SUCCESS,
            params: { name, path, data: dataParam }
        });
        res.status(200).json(result);
    });
    const uploadFileByUrl = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
        const { name, path, url } = req.body;
        logger_1.logger.info("Trying to upload a file by url", {
            req,
            result: node_core_1.Result.IN_PROGRESS,
            params: { name, path, url }
        });
        let result;
        try {
            result = yield storageService.uploadMediaByUrl(name, path, url);
        }
        catch (e) {
            return next(e);
        }
        logger_1.logger.info("File upload by url successfully", {
            req,
            result: node_core_1.Result.SUCCESS,
            params: { name, path, url }
        });
        res.status(200).json(result);
    });
    const listFolderFiles = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
        const { path } = req.body;
        logger_1.logger.info("Trying to list folder files", {
            req,
            result: node_core_1.Result.IN_PROGRESS,
            params: { path }
        });
        let result;
        try {
            result = yield storageService.listFiles(path);
        }
        catch (e) {
            return next(e);
        }
        logger_1.logger.info("Folder files listed successfully", {
            req,
            result: node_core_1.Result.SUCCESS,
            params: { path }
        });
        res.status(200).json(result);
    });
    return {
        createFolder,
        uploadFileByUrl,
        uploadFileByBase64,
        listFolderFiles,
    };
};
//# sourceMappingURL=storage.controller.js.map