import {
    CreateFolderResponse,
    CreateFolderResult,
    ListFilesResponse,
    MulterFile,
    StorageService,
    UploadMediaFileResponse
} from "./storage.interface";
import {NextFunction, Response} from "express";
import {logger} from "../core/logger";
import {LoggedRequest, Result} from "@consus/node-core";
import {ProviderError} from "../core/provider.error";

interface MulterRequest {
    file?: MulterFile;
}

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

    const uploadFileByBase64 = async (req: LoggedRequest, res: Response, next: NextFunction): Promise<void> => {
        const {name, path, data} = req.body;
        const dataParam = data.substring(0, 10) + '...';
        logger.info("Trying to upload a file by base64", {
            req,
            result: Result.IN_PROGRESS,
            params: {name, path, data: dataParam}
        })

        let result: UploadMediaFileResponse;

        try {
            result = await storageService.uploadMediaByBase64(name, path, data);
        } catch (e) {
            return next(e);
        }

        logger.info("File upload by base64 successfully", {
            req,
            result: Result.SUCCESS,
            params: {name, path, data: dataParam}
        })

        res.status(200).json(result);
    }

    const uploadFileByUrl = async (req: LoggedRequest, res: Response, next: NextFunction): Promise<void> => {
        const {name, path, url} = req.body;
        logger.info("Trying to upload a file by url", {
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

        logger.info("File upload by url successfully", {
            req,
            result: Result.SUCCESS,
            params: {name, path, url}
        })

        res.status(200).json(result);
    }

    const uploadVideoByUrl = async (req: LoggedRequest, res: Response, next: NextFunction): Promise<void> => {
        const {name, path, url} = req.body;
        logger.info("Trying to upload a video by url", {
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

        logger.info("Video upload by url successfully", {
            req,
            result: Result.SUCCESS,
            params: {name, path, url}
        })

        res.status(200).json(result);
    }



    const uploadMediaMultipart = async (req: MulterRequest & LoggedRequest, res: Response, next: NextFunction): Promise<void> => {
        const {path, name} = req.body;
        console.log(req.body);
        const file = req.file;

        if (!file) {
            res.status(400).json({ error: 'No media file uploaded' });
            return;
        }

        logger.info("Trying to upload a media file via multipart", {
            req,
            result: Result.IN_PROGRESS,
            params: {path, filename: file.originalname, size: file.size}
        })

        let result: UploadMediaFileResponse;

        try {
            result = await storageService.uploadMediaMultipart(name, file, path);
        } catch (e) {
            return next(e);
        }

        logger.info("Media file upload via multipart successfully", {
            req,
            result: Result.SUCCESS,
            params: {path, filename: name, size: file.size}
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
        uploadFileByUrl,
        uploadFileByBase64,
        uploadVideoByUrl,
        uploadMediaMultipart,
        listFolderFiles,
    }
};

