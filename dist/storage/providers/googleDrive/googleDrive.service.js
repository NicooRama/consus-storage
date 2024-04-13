"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    Object.defineProperty(o, k2, { enumerable: true, get: function() { return m[k]; } });
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoogleDriveService = void 0;
const storage_interface_1 = require("../../storage.interface");
const fs = __importStar(require("fs"));
const fs_1 = require("fs");
const googleapis_1 = require("googleapis");
const file_utils_1 = require("../../../shared/file.utils");
const config_1 = require("../../../core/config");
const storage_utils_1 = require("../../storage.utils");
var PersistMode;
(function (PersistMode) {
    PersistMode[PersistMode["CREATE"] = 0] = "CREATE";
    PersistMode[PersistMode["UPDATE"] = 1] = "UPDATE";
})(PersistMode || (PersistMode = {}));
class GoogleDriveService {
    constructor() {
        this.keyName = "GOOGLE_DRIVE";
        this.TOKEN_PATH = config_1.config.tokenPath;
        this.CREDENTIALS_PATH = config_1.config.credentialsPath;
        this.ROOT_FOLDER_NAME = config_1.config.rootFolderName;
        this.listFiles = (path) => __awaiter(this, void 0, void 0, function* () {
            const pathToFind = file_utils_1.normalizePath(path);
            const folder = yield this.findByPath(pathToFind, { onlyFolders: true });
            const files = yield this.findFiles(`'${folder.id}' in parents`);
            return files.map((file) => ({
                name: file.name,
                key: file.id,
                link: this.buildLink(file.id),
                previewLink: this.buildPreviewLink(file.id)
            }));
        });
        this.createFolder = (name, pathTo = "") => __awaiter(this, void 0, void 0, function* () {
            const pathToStorage = file_utils_1.normalizePath(pathTo);
            const pathToFind = `${pathToStorage}/${name}`;
            const folder = yield this.findByPath(pathToFind, { onlyFolders: true });
            if (folder) {
                return {
                    key: folder.id,
                    name: folder.name,
                    result: storage_interface_1.CreateFolderResult.NOT_MODIFIED,
                };
            }
            const parentFolder = yield this.findByPath(pathToStorage, { onlyFolders: true });
            let result;
            try {
                result = yield this.drive.files.create({
                    resource: {
                        name,
                        mimeType: 'application/vnd.google-apps.folder',
                        parents: [parentFolder.id]
                    },
                });
            }
            catch (e) {
                throw e;
            }
            const file = result.data;
            return {
                key: file.id,
                name: file.name,
                result: storage_interface_1.CreateFolderResult.CREATED,
            };
        });
        this.findFiles = (query, { onlyFolders = false } = {}) => __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield this.drive.files.list({
                    q: `${query}${onlyFolders ? " and mimeType = 'application/vnd.google-apps.folder' " : " "}and trashed = false`,
                    fields: 'files(id, name, parents)',
                });
                return result.data.files;
            }
            catch (e) {
                throw e;
            }
        });
        this.findByPath = (path = "", { onlyFolders = false } = {}) => __awaiter(this, void 0, void 0, function* () {
            const pathParts = file_utils_1.normalizeAndSplitInParts(path);
            const queryNames = [this.ROOT_FOLDER_NAME, ...pathParts].map(part => `name='${part}'`).join(' or ');
            // asumo que son folders por ahora
            const folders = yield this.findFiles(queryNames, { onlyFolders });
            let parent = folders.find(folder => folder.name === this.ROOT_FOLDER_NAME);
            for (let i = 0; i < pathParts.length; i++) {
                parent = folders.find(folder => folder.name.toLowerCase() === pathParts[i].toLowerCase() && folder.parents.some(folderParent => folderParent === parent.id));
                if (!parent) {
                    return null;
                }
            }
            return parent;
        });
        this.uploadMediaByUrl = (name, pathTo, url) => __awaiter(this, void 0, void 0, function* () {
            let response;
            try {
                response = yield storage_utils_1.getImageByUrl(url);
            }
            catch (e) {
                throw e;
            }
            return yield this.uploadMedia(name, pathTo, response);
        });
        this.uploadMediaByBase64 = (name, pathTo, base64) => __awaiter(this, void 0, void 0, function* () {
            return yield this.uploadMedia(name, pathTo, base64.split(/,(.+)/)[1]);
        });
        /**
         * @param name: ei. photo.jpg
         * @param pathTo: ei. foo/bar
         * @param dataToPersist
         */
        this.uploadMedia = (name, pathTo, dataToPersist) => __awaiter(this, void 0, void 0, function* () {
            const pathToStorage = file_utils_1.normalizePath(pathTo);
            const pathToFind = `${pathToStorage}/${name}`;
            const file = yield this.findByPath(pathToFind, { onlyFolders: false });
            const mode = !file ? PersistMode.CREATE : PersistMode.UPDATE;
            const parentFolder = yield this.findByPath(pathToStorage, { onlyFolders: true });
            const buffer = Buffer.from(dataToPersist, "base64");
            try {
                yield file_utils_1.writeBufferToFile(name, buffer);
            }
            catch (e) {
                throw e;
            }
            const stream = file_utils_1.readFileToStream(name);
            const fileMetadata = {
                'name': name,
            };
            const media = {
                mimeType: `image/${name.split('.').pop()}`,
                body: stream
            };
            let result;
            try {
                if (mode === PersistMode.CREATE) {
                    result = yield this.drive.files.create({
                        resource: Object.assign(Object.assign({}, fileMetadata), { parents: [parentFolder.id] }),
                        media: media,
                    });
                }
                else {
                    result = yield this.drive.files.update({
                        fileId: file.id,
                        resource: fileMetadata,
                        media: media,
                    });
                }
            }
            catch (e) {
                throw e;
            }
            fs.unlink(name, (err) => {
                if (err) {
                    console.log(err);
                }
            });
            const { data } = result;
            const { id } = data;
            return {
                name,
                key: id,
                link: this.buildLink(id),
                previewLink: this.buildPreviewLink(id),
            };
        });
        const credentials = JSON.parse(fs_1.readFileSync(this.CREDENTIALS_PATH));
        const { client_secret, client_id, redirect_uris } = credentials.installed;
        this.oAuth2Client = new googleapis_1.google.auth.OAuth2(client_id, client_secret, redirect_uris[0]);
        const token = JSON.parse(fs_1.readFileSync(this.TOKEN_PATH));
        this.oAuth2Client.setCredentials(token);
        this.drive = googleapis_1.google.drive({ version: 'v3', auth: this.oAuth2Client });
    }
    buildLink(id) {
        return `https://drive.google.com/file/d/${id}/view`;
    }
    buildPreviewLink(id) {
        return `https://drive.google.com/uc?export=download&id=${id}`;
    }
}
exports.GoogleDriveService = GoogleDriveService;
//# sourceMappingURL=googleDrive.service.js.map