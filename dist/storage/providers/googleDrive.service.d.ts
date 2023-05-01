import { CreateFolderResponse, StorageService, UploadMediaFileResponse } from "../storage.interface";
import { OAuth2Client } from "google-auth-library";
export declare class GoogleDriveService implements StorageService {
    keyName: string;
    TOKEN_PATH: string;
    CREDENTIALS_PATH: string;
    ROOT_FOLDER_NAME: string;
    oAuth2Client: OAuth2Client;
    drive: any;
    constructor();
    createFolder: (name: string, pathTo?: string) => Promise<CreateFolderResponse>;
    findFiles: (query: string, { onlyFolders }?: {
        onlyFolders?: boolean;
    }) => Promise<any[]>;
    findByPath: (path?: string, { onlyFolders }?: {
        onlyFolders?: boolean;
    }) => Promise<any>;
    /**
     * @param name: ei. photo.jpg
     * @param pathTo: ei. foo/bar
     * @param url
     */
    uploadMediaByUrl: (name: string, pathTo: string, url: string) => Promise<UploadMediaFileResponse>;
}
