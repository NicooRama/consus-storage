import { CreateFolderResponse, ListFilesResponse, StorageService, UploadMediaFileResponse } from "../../storage.interface";
import { AxiosInstance } from "axios";
import { SirvFile } from "./sirv.interface";
export declare class SirvService implements StorageService {
    keyName: string;
    instance: AxiosInstance;
    token: string;
    constructor();
    login(): Promise<string>;
    createFolder(name: any, pathTo?: string): Promise<CreateFolderResponse>;
    readFolder(path: string, token: string): Promise<SirvFile[]>;
    existsFolder(name: string, path: string): Promise<boolean>;
    getFile(name: string): Promise<SirvFile>;
    listFiles(path: string): Promise<ListFilesResponse>;
    uploadMediaByBase64(name: string, pathTo: string, base64: string): Promise<UploadMediaFileResponse>;
    uploadMediaByUrl(name: string, pathTo: string, url: string): Promise<UploadMediaFileResponse>;
    uploadMedia: (name: string, pathTo: string, dataToPersist: any) => Promise<UploadMediaFileResponse>;
}
