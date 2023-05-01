export declare const UploadMediaFileRequestBody: {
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
