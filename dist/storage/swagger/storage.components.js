"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateFolderRequestBody = exports.UploadMediaFileRequestBody = void 0;
exports.UploadMediaFileRequestBody = {
    required: true,
    content: {
        'application/json': {
            schema: {
                type: 'object',
                properties: {
                    name: {
                        type: 'string',
                        example: 'Example.jpg',
                    },
                    url: {
                        type: 'string',
                        example: 'https://us.123rf.com/450wm/outchill/outchill1712/outchill171201487/91259550-ejemplo-texto-escrito-en-sello-con-textura-vintage-de-goma-redonda-amarilla-.jpg'
                    },
                    path: {
                        type: 'string',
                        example: '',
                    }
                },
                required: ['name', 'url']
            }
        }
    }
};
exports.CreateFolderRequestBody = {
    required: true,
    content: {
        'application/json': {
            schema: {
                type: 'object',
                properties: {
                    name: {
                        type: 'string',
                        example: 'Alimentary'
                    },
                    path: {
                        type: 'string',
                        example: "",
                    }
                },
                required: ['name']
            }
        }
    }
};
//# sourceMappingURL=storage.components.js.map