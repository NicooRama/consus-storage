import { StorageService } from "./storage.interface";
import { NextFunction, Response } from "express";
import { LoggedRequest } from "@consus/node-core";
export declare const StorageController: (storageService: StorageService) => {
    createFolder: (req: LoggedRequest, res: Response, next: NextFunction) => Promise<void>;
    uploadFileByUrl: (req: LoggedRequest, res: Response, next: NextFunction) => Promise<void>;
    uploadFileByBase64: (req: LoggedRequest, res: Response, next: NextFunction) => Promise<void>;
    listFolderFiles: (req: LoggedRequest, res: Response, next: NextFunction) => Promise<void>;
};
