import { CreateFolderResponse, ListFilesResponse, StorageService, UploadMediaFileResponse } from "../../storage.interface";
export declare class ImgurService implements StorageService {
    keyName: string;
    instance: import("axios").AxiosInstance;
    /**
     * Esta api no tiene forma de saber si el album ya existe, hay que verificarlo por base de datos
     * @param name
     * @param pathTo
     */
    createFolder(name: string, pathTo: string | undefined): Promise<CreateFolderResponse>;
    listFiles(path: string): Promise<ListFilesResponse>;
    uploadMedia(name: string, pathTo: string, dataToPersist: string): Promise<{
        name: string;
        key: string;
        link: string;
        previewLink: string;
    }>;
    uploadMediaByBase64(name: string, pathTo: string, base64: string): Promise<UploadMediaFileResponse>;
    uploadMediaByUrl(name: string, pathTo: string, url: string): Promise<UploadMediaFileResponse>;
}
