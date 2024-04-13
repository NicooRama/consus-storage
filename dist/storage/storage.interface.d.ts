export interface StorageService {
    keyName: string;
    createFolder: (name: string, pathTo?: string) => Promise<CreateFolderResponse>;
    uploadMediaByUrl: (name: string, pathTo: string, url: string) => Promise<UploadMediaFileResponse>;
    uploadMediaByBase64: (name: string, pathTo: string, base64: string) => Promise<UploadMediaFileResponse>;
    listFiles: (path: string) => Promise<ListFilesResponse>;
}
export declare enum CreateFolderResult {
    CREATED = "CREATED",
    NOT_MODIFIED = "NOT_MODIFIED"
}
export declare type CreateFolderResponse = {
    name: string;
    key: string;
    result: CreateFolderResult;
};
export declare type ListFilesResponse = {
    name: string;
    key: string;
    previewLink: string;
}[];
export declare type UploadMediaFileResponse = {
    name: string;
    key: string;
    previewLink?: string;
    link: string;
};
