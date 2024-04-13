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
exports.LocalStorageService = void 0;
const storage_interface_1 = require("../../storage.interface");
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const js_utils_1 = require("@consus/js-utils");
const config_1 = require("../../../core/config");
const storage_utils_1 = require("../../storage.utils");
const fs = fs_1.default.promises;
class LocalStorageService {
    constructor() {
        this.keyName = 'LOCAL_STORAGE';
        this.rootPath = config_1.config.rootPath;
        this.host = config_1.config.host;
        this.generateKey = (path) => {
            return js_utils_1.StrUtils.removeAccents(path)
                .replace(/\./g, '-').replace(/\//g, '-').replace(/\\/g, '-').trim().replace(/ /g, '-').toLowerCase();
        };
        this.getAbsolutePath = (path, name) => {
            return path_1.default.join(this.rootPath, path, name || '');
        };
        this.createFolder = (name, pathTo) => __awaiter(this, void 0, void 0, function* () {
            const relativePath = path_1.default.join(pathTo || '', name);
            const absolutePath = this.getAbsolutePath(relativePath);
            const key = this.generateKey(relativePath);
            const resultPath = yield fs.mkdir(absolutePath, { recursive: true });
            if (!resultPath) {
                return {
                    name,
                    key,
                    result: storage_interface_1.CreateFolderResult.NOT_MODIFIED
                };
            }
            return {
                name,
                key,
                result: storage_interface_1.CreateFolderResult.CREATED
            };
        });
        this.uploadMediaByUrl = (name, pathTo, url) => __awaiter(this, void 0, void 0, function* () {
            const relativePath = path_1.default.join(pathTo, name);
            const absolutePath = this.getAbsolutePath(relativePath);
            const key = this.generateKey(relativePath);
            const response = yield storage_utils_1.getImageByUrl(url);
            yield fs.appendFile(absolutePath, Buffer.from(response));
            const link = path_1.default.join(this.host, relativePath);
            return {
                name,
                key,
                previewLink: link,
                link: link
            };
        });
        this.uploadMediaByBase64 = (name, pathTo, base64) => __awaiter(this, void 0, void 0, function* () {
            const relativePath = path_1.default.join(pathTo, name);
            const absolutePath = this.getAbsolutePath(relativePath);
            const key = this.generateKey(relativePath);
            console.log(key);
            const matches = base64.match(/^data:([A-Za-z-+/]+);base64,(.+)$/);
            // const type = matches[1];
            const data = matches[2];
            yield fs.appendFile(absolutePath, Buffer.from(data, 'base64'));
            const link = path_1.default.join(this.host, relativePath);
            return {
                name,
                key,
                previewLink: link,
                link: link
            };
        });
        this.listFiles = (path) => __awaiter(this, void 0, void 0, function* () {
            const filesAndFolders = yield fs.readdir(this.getAbsolutePath(path));
            const files = filesAndFolders.filter(file => fs_1.default.statSync(this.getAbsolutePath(path, file)).isFile());
            return files.map(file => ({
                name: file,
                key: this.generateKey(path_1.default.join(path, file)),
                previewLink: path_1.default.join(this.host, path_1.default.join(path, file))
            }));
        });
    }
}
exports.LocalStorageService = LocalStorageService;
//# sourceMappingURL=local.service.js.map