import { CreateFolderResponse, ListFilesResponse, StorageService, UploadMediaFileResponse } from "../../storage.interface";
import { OAuth2Client } from "google-auth-library";
export declare class GoogleDriveService implements StorageService {
    keyName: string;
    TOKEN_PATH: string;
    CREDENTIALS_PATH: string;
    ROOT_FOLDER_NAME: string;
    oAuth2Client: OAuth2Client;
    drive: any;
    constructor();
    listFiles: (path: string) => Promise<ListFilesResponse>;
    createFolder: (name: string, pathTo?: string) => Promise<CreateFolderResponse>;
    findFiles: (query: string, { onlyFolders }?: {
        onlyFolders?: boolean;
    }) => Promise<any[]>;
    findByPath: (path?: string, { onlyFolders }?: {
        onlyFolders?: boolean;
    }) => Promise<any>;
    uploadMediaByUrl: (name: string, pathTo: string, url: string) => Promise<UploadMediaFileResponse>;
    uploadMediaByBase64: (name: string, pathTo: string, base64: string) => Promise<UploadMediaFileResponse>;
    /**
     * @param name: ei. photo.jpg
     * @param pathTo: ei. foo/bar
     * @param dataToPersist
     */
    uploadMedia: (name: string, pathTo: string, dataToPersist: any) => Promise<UploadMediaFileResponse>;
    buildLink(id: string): string;
    buildPreviewLink(id: string): string;
}
