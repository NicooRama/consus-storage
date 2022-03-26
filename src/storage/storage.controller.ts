import {
    CreateFolderResponse,
    CreateFolderResult,
    ListFilesResponse,
    StorageService,
    UploadMediaFileResponse
} from "./storage.interface";
import {NextFunction, Response} from "express";
import {logger} from "../core/logger";
import {LoggedRequest, Result} from "@consus/node-core";
import {ProviderError} from "../core/provider.error";

export const StorageController = (storageService: StorageService) => {
    const createFolder = async (req: LoggedRequest, res: Response, next: NextFunction): Promise<void> => {
        const {name, path} = req.body;
        logger.info("Trying to create a new folder", {
            req,
            result: Result.IN_PROGRESS,
            params: {name, path}
        })

        let response: CreateFolderResponse;

        try {
            response = await storageService.createFolder(name, path);
        } catch (e) {
            return next(new ProviderError(storageService.keyName, e));
        }

        logger.info(response.result === CreateFolderResult.CREATED ? "Folder created successfully" : "Folder not created because already exists", {
            req,
            result: Result.SUCCESS,
            params: {name, path}
        });

        res.status(response.result === CreateFolderResult.CREATED ? 201 : 200).json(response);
    }

    const uploadFile = async (req: LoggedRequest, res: Response, next: NextFunction): Promise<void> => {
        const {name, path, url} = req.body;
        logger.info("Trying to upload a file", {
            req,
            result: Result.IN_PROGRESS,
            params: {name, path, url}
        })

        let result: UploadMediaFileResponse;

        try {
            result = await storageService.uploadMediaByUrl(name, path, url);
        } catch (e) {
            return next(e);
        }

        logger.info("File upload successfully", {
            req,
            result: Result.SUCCESS,
            params: {name, path, url}
        })

        res.status(200).json(result);
    }

    const listFolderFiles = async (req: LoggedRequest, res: Response, next: NextFunction): Promise<void> => {
        const {path} = req.body;
        logger.info("Trying to list folder files", {
            req,
            result: Result.IN_PROGRESS,
            params: {path}
        })

        let result: ListFilesResponse;

        try {
            result = await storageService.listFiles(path);
        } catch (e) {
            return next(e);
        }

        logger.info("Folder files listed successfully", {
            req,
            result: Result.SUCCESS,
            params: {path}
        })

        res.status(200).json(result);
    }

    return {
        createFolder,
        uploadFile,
        listFolderFiles,
    }
};

