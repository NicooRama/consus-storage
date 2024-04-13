export declare const UploadMediaFileByUrlRequestBody: {
    required: boolean;
    content: {
        'application/json': {
            schema: {
                type: string;
                properties: {
                    name: {
                        type: string;
                        example: string;
                    };
                    url: {
                        type: string;
                        example: string;
                    };
                    path: {
                        type: string;
                        example: string;
                    };
                };
                required: string[];
            };
        };
    };
};
export declare const UploadMediaFileByBase64RequestBody: {
    required: boolean;
    content: {
        'application/json': {
            schema: {
                type: string;
                properties: {
                    name: {
                        type: string;
                        example: string;
                    };
                    data: {
                        type: string;
                    };
                    path: {
                        type: string;
                        example: string;
                    };
                };
                required: string[];
            };
        };
    };
};
export declare const CreateFolderRequestBody: {
    required: boolean;
    content: {
        'application/json': {
            schema: {
                type: string;
                properties: {
                    name: {
                        type: string;
                        example: string;
                    };
                    path: {
                        type: string;
                        example: string;
                    };
                };
                required: string[];
            };
        };
    };
};
export declare const ListFolderFilesRequestBody: {
    required: boolean;
    content: {
        'application/json': {
            schema: {
                type: string;
                properties: {
                    path: {
                        type: string;
                        example: string;
                    };
                };
            };
        };
    };
};
