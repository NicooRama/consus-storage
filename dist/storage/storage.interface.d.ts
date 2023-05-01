export interface StorageService {
    keyName: string;
    createFolder: (name: string, pathTo?: string) => Promise<CreateFolderResponse>;
    uploadMediaByUrl: (name: string, pathTo: string, url: string) => Promise<UploadMediaFileResponse>;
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
export declare type UploadMediaFileResponse = {
    name: string;
    key: string;
    previewLink?: string;
    link: string;
};
