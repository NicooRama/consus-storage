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
exports.ImgBBService = void 0;
const axios_1 = __importDefault(require("axios"));
const config_1 = require("../../../core/config");
const form_data_1 = __importDefault(require("form-data"));
class ImgBBService {
    constructor() {
        this.keyName = "IMG_BB";
        this.instance = axios_1.default.create({
            baseURL: `https://api.imgbb.com/1`,
        });
    }
    createFolder(name, pathTo) {
        throw new Error('Method not supported');
    }
    listFiles(path) {
        throw new Error('Method not supported');
    }
    uploadMediaByBase64(name, pathTo, base64) {
        return Promise.resolve(undefined);
    }
    uploadMediaByUrl(name, pathTo, url) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const form = new form_data_1.default();
                form.append('image', 'https://webkit.org/demos/srcset/image-src.png');
                form.append('name', 'alimentary-kiten');
                const response = yield axios_1.default.post('https://api.imgbb.com/1/upload', form, {
                    params: {
                        'key': 'a3acb4c86537a01edd3ee8703e345b26',
                    },
                    headers: Object.assign({}, form.getHeaders())
                });
                return {
                    name: response.data.data.image.name,
                    key: response.data.data.image.name,
                    previewLink: response.data.data.display_url,
                    link: response.data.data.url,
                };
            }
            catch (e) {
                console.log(config_1.config.imgBBApiKey);
                console.log(e.response.data.error);
                console.error(e);
            }
        });
    }
}
exports.ImgBBService = ImgBBService;
//# sourceMappingURL=imgBB.service.js.map