export declare const storagePaths: {
    '/api/storage/folders': {
        post: {
            summary: string;
            description: string;
            tags: string[];
            parameters: any[];
            security: any[];
            requestBody: {
                $ref: string;
            };
            responses: {
                200: {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                type: string;
                                properties: {
                                    name: {
                                        type: string;
                                        example: string;
                                    };
                                    key: {
                                        type: string;
                                        example: string;
                                    };
                                };
                            };
                        };
                    };
                };
                201: {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                type: string;
                                properties: {
                                    name: {
                                        type: string;
                                        example: string;
                                    };
                                    key: {
                                        type: string;
                                        example: string;
                                    };
                                };
                            };
                        };
                    };
                };
            };
        };
    };
    '/api/storage/folders/files': {
        post: {
            summary: string;
            description: string;
            tags: string[];
            parameters: any[];
            security: any[];
            requestBody: {
                $ref: string;
            };
            responses: {
                200: {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                type: string;
                                items: {
                                    type: string;
                                    properties: {
                                        name: {
                                            type: string;
                                            example: string;
                                        };
                                        key: {
                                            type: string;
                                            example: string;
                                        };
                                        previewLink: {
                                            type: string;
                                            example: string;
                                        };
                                        link: {
                                            type: string;
                                            example: string;
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            };
        };
    };
    '/api/storage/files': {
        post: {
            summary: string;
            description: string;
            tags: string[];
            parameters: any[];
            security: any[];
            requestBody: {
                $ref: string;
            };
            responses: {
                200: {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                type: string;
                                properties: {
                                    name: {
                                        type: string;
                                        example: string;
                                    };
                                    key: {
                                        type: string;
                                        example: string;
                                    };
                                    previewLink: {
                                        type: string;
                                        example: string;
                                    };
                                    link: {
                                        type: string;
                                        example: string;
                                    };
                                };
                            };
                        };
                    };
                };
            };
        };
    };
    '/api/storage/files/base64': {
        post: {
            summary: string;
            description: string;
            tags: string[];
            parameters: any[];
            security: any[];
            requestBody: {
                $ref: string;
            };
            responses: {
                200: {
                    description: string;
                    content: {
                        'application/json': {
                            schema: {
                                type: string;
                                properties: {
                                    name: {
                                        type: string;
                                        example: string;
                                    };
                                    key: {
                                        type: string;
                                        example: string;
                                    };
                                    previewLink: {
                                        type: string;
                                        example: string;
                                    };
                                    link: {
                                        type: string;
                                        example: string;
                                    };
                                };
                            };
                        };
                    };
                };
            };
        };
    };
};
