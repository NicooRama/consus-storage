import {NextFunction, Request, Response} from "express";
import {ApiLogger, LoggedRequest} from "@consus/node-core";
import {ApiError} from "@consus/node-core";
import {StorageError} from "./storage.error";
import {Messages} from "./messages";
import {ProviderError} from "./provider.error";
import {InvalidFileError} from "../storage/file.safety";

export const createStorageErrorHandler = (logger: ApiLogger) => {
    return (error: Error, req: LoggedRequest, res: Response, next: NextFunction): Response => {
        switch (error.name) {
            case 'ProviderError':
                const providerError: ProviderError = error as ProviderError;
                logger.error(`Error found on provider request - Provider=${providerError.provider}`, {
                    req,
                    error: providerError.encapsulatedError,
                })
                return res.status(500).send(Messages.DEFAULT_ERROR)
            case 'InvalidFileError':
                /* Lo que mandó el cliente no se puede guardar (tipo, tamaño, ruta o URL no permitidos). */
                const invalidFile = error as InvalidFileError;
                logger.error(`Invalid file: ${invalidFile.message}`, {req, error});
                return res.status(invalidFile.status).json({status: invalidFile.status, title: 'Invalid File', detail: invalidFile.message});
            case 'StorageError':
                const storageError: StorageError = error as StorageError;
                logger.error(`Internal error found`, {
                    req,
                    error,
                })
                return res.status(storageError.status).send(storageError.friendlyMessage);
            default:
                logger.error(`Unexpected error`, {
                    req,
                    error,
                })
                return res.status(500).send(Messages.DEFAULT_ERROR);
        }
    }
};
