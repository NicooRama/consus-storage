"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SirvService = void 0;
const storage_interface_1 = require("../../storage.interface");
const axios_1 = __importDefault(require("axios"));
const config_1 = require("../../../core/config");
const storage_utils_1 = require("../../storage.utils");
const file_utils_1 = require("../../../shared/file.utils");
class SirvService {
    constructor() {
        this.keyName = "SIRV";
        this.uploadMedia = (name, pathTo, dataToPersist) => __awaiter(this, void 0, void 0, function* () {
            yield this.login();
            const pathToFind = ["", config_1.config.rootFolderName, ...file_utils_1.normalizePath(pathTo).split('/')].join('/');
            const pathToStorage = `${pathToFind}/${name}`;
            const buffer = Buffer.from(dataToPersist, "base64");
            try {
                yield file_utils_1.writeBufferToFile(name, buffer);
            }
            catch (e) {
                throw e;
            }
            const data = file_utils_1.readFile(name);
            yield this.instance.post('/files/upload', data, {
                headers: {
                    'content-type': `image/${name.split('.').pop()}`,
                    authorization: `Bearer ${this.token}`
                },
                params: {
                    filename: pathToStorage
                }
            });
            return {
                name: name,
                key: pathToStorage,
                previewLink: `https://partatyl.sirv.com${pathToStorage}`,
                link: `https://partatyl.sirv.com${pathToStorage}`
            };
        });
        this.instance = axios_1.default.create({
            baseURL: `https://api.sirv.com/v2`,
        });
    }
    login() {
        var _a;
        return __awaiter(this, void 0, void 0, function* () {
            const response = yield this.instance.post('/token', {
                'clientId': config_1.config.sirvClientId,
                'clientSecret': config_1.config.sirvClientSecret,
            });
            this.token = (_a = response.data) === null || _a === void 0 ? void 0 : _a.token;
            return this.token;
        });
    }
    createFolder(name, pathTo = '') {
        return __awaiter(this, void 0, void 0, function* () {
            const exists = yield this.existsFolder(name, pathTo);
            if (exists) {
                return {
                    name: name,
                    key: [pathTo, name].join('/'),
                    result: storage_interface_1.CreateFolderResult.NOT_MODIFIED
                };
            }
            const response = yield this.instance.post('/files/mkdir', {
                'dirname': pathTo ? [pathTo, name].join('/') : name,
            }, {
                headers: {
                    Authorization: `Bearer ${this.token}`
                }
            });
            return {
                name: response.data.name,
                key: [pathTo, name].join('/'),
                result: storage_interface_1.CreateFolderResult.CREATED
            };
        });
    }
    readFolder(path, token) {
        return __awaiter(this, void 0, void 0, function* () {
            const response = yield this.instance.get('/files/readdir', {
                params: {
                    dirname: path
                },
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            return response.data.contents;
        });
    }
    existsFolder(name, path) {
        return __awaiter(this, void 0, void 0, function* () {
            const files = yield this.readFolder(path, this.token);
            return files.some(file => file.isDirectory && file.filename === name);
        });
    }
    getFile(name) {
        return __awaiter(this, void 0, void 0, function* () {
            const response = yield this.instance.get('/files/stat', {
                params: {
                    filename: name
                },
                headers: {
                    Authorization: `Bearer ${this.token}`
                }
            });
            return response.data;
        });
    }
    listFiles(path) {
        return __awaiter(this, void 0, void 0, function* () {
            throw new Error('Method not implemented.');
        });
    }
    uploadMediaByBase64(name, pathTo, base64) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield this.uploadMedia(name, pathTo, base64.split(/,(.+)/)[1]);
        });
    }
    uploadMediaByUrl(name, pathTo, url) {
        return __awaiter(this, void 0, void 0, function* () {
            let response;
            try {
                response = yield storage_utils_1.getImageByUrl(url);
            }
            catch (e) {
                throw e;
            }
            return yield this.uploadMedia(name, pathTo, response);
        });
    }
}
exports.SirvService = SirvService;
//# sourceMappingURL=sirv.service.js.map