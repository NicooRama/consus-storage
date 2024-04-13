import { CreateFolderResponse, ListFilesResponse, StorageService, UploadMediaFileResponse } from "../../storage.interface";
export declare class LocalStorageService implements StorageService {
    keyName: string;
    rootPath: string;
    host: string;
    constructor();
    private generateKey;
    private getAbsolutePath;
    createFolder: (name: string, pathTo?: string) => Promise<CreateFolderResponse>;
    uploadMediaByUrl: (name: string, pathTo: string, url: string) => Promise<UploadMediaFileResponse>;
    uploadMediaByBase64: (name: string, pathTo: string, base64: string) => Promise<UploadMediaFileResponse>;
    listFiles: (path: string) => Promise<ListFilesResponse>;
}
