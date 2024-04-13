import { StorageService, ListFilesResponse, CreateFolderResponse, UploadMediaFileResponse } from "../../storage.interface";
import { AxiosInstance } from "axios";
export declare class ImgBBService implements StorageService {
    keyName: string;
    instance: AxiosInstance;
    constructor();
    createFolder(name: string, pathTo: string | undefined): Promise<CreateFolderResponse>;
    listFiles(path: string): Promise<ListFilesResponse>;
    uploadMediaByBase64(name: string, pathTo: string, base64: string): Promise<UploadMediaFileResponse>;
    uploadMediaByUrl(name: string, pathTo: string, url: string): Promise<UploadMediaFileResponse>;
}
