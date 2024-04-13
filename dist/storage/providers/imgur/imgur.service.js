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
exports.ImgurService = void 0;
const storage_interface_1 = require("../../storage.interface");
const axios_1 = __importDefault(require("axios"));
const form_data_1 = __importDefault(require("form-data"));
const config_1 = require("../../../core/config");
const folder_model_1 = require("../../../db/folder.model");
const file_utils_1 = require("../../../shared/file.utils");
const storage_utils_1 = require("../../storage.utils");
class ImgurService {
    constructor() {
        this.keyName = 'IMG_UR';
        this.instance = axios_1.default.create({
            baseURL: `https://api.imgur.com/3`
        });
    }
    /**
     * Esta api no tiene forma de saber si el album ya existe, hay que verificarlo por base de datos
     * @param name
     * @param pathTo
     */
    createFolder(name, pathTo) {
        return __awaiter(this, void 0, void 0, function* () {
            const folder = yield folder_model_1.FolderModel.findOne({ name });
            if (folder) {
                return {
                    name,
                    key: folder.externalId,
                    result: storage_interface_1.CreateFolderResult.NOT_MODIFIED
                };
            }
            const form = new form_data_1.default();
            form.append('title', name);
            let response;
            response = yield this.instance.post(`/album`, form, {
                headers: Object.assign(Object.assign({}, form.getHeaders()), { Authorization: `Bearer ${config_1.config.imgUrAccessToken}` })
            });
            yield new folder_model_1.FolderModel({
                name,
                provider: this.keyName,
                externalId: response.data.data.id
            }).save();
            return {
                name,
                key: response.data.data.id,
                result: storage_interface_1.CreateFolderResult.CREATED
            };
        });
    }
    listFiles(path) {
        return Promise.resolve(undefined);
    }
    uploadMedia(name, pathTo, dataToPersist) {
        return __awaiter(this, void 0, void 0, function* () {
            const folder = yield folder_model_1.FolderModel.findOne({ name: pathTo });
            if (!folder) {
                throw new Error('Folder not found');
            }
            const buffer = Buffer.from(dataToPersist, "base64");
            try {
                yield file_utils_1.writeBufferToFile(name, buffer);
            }
            catch (e) {
                throw e;
            }
            const stream = file_utils_1.readFileToStream(name);
            const form = new form_data_1.default();
            form.append('image', stream);
            form.append('album', folder.externalId);
            form.append('name', name);
            const response = yield this.instance.post('/upload', form, {
                headers: Object.assign(Object.assign({}, form.getHeaders()), { Authorization: `Bearer ${config_1.config.imgUrAccessToken}` })
            });
            return {
                name: response.data.data.name,
                key: response.data.data.id,
                link: response.data.data.link,
                previewLink: response.data.data.link
            };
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
exports.ImgurService = ImgurService;
//# sourceMappingURL=imgur.service.js.map