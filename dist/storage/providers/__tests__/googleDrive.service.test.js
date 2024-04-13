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
Object.defineProperty(exports, "__esModule", { value: true });
jest.setTimeout(60000000);
jest.mock('googleapis', () => ({
    google: {
        auth: {
            OAuth2: function () {
                this.setCredentials = function () { };
            },
        },
        drive: ({ version, auth }) => {
            return ({
                files: {
                    create: jest.fn(),
                    list: jest.fn(),
                    get: jest.fn(),
                }
            });
        }
    }
}));
jest.mock('axios', () => ({
    get: jest.fn(),
}));
const googleDrive_service_1 = require("../googleDrive/googleDrive.service");
describe('googleDrive.service', () => {
    const googleDriveService = new googleDrive_service_1.GoogleDriveService();
    const service = googleDriveService;
    describe('createFolder', () => {
        beforeEach(() => {
            googleDriveService.drive.files.list.mockClear();
            googleDriveService.drive.files.create.mockClear();
        });
        it('Create a folder that not exists', () => __awaiter(void 0, void 0, void 0, function* () {
            googleDriveService.drive.files.list.mockImplementation((name) => ({ data: { files: [{ id: '1', name: 'Storage' }] } }));
            googleDriveService.drive.files.create.mockImplementationOnce(({ resource }) => ({ data: { id: '2', name: resource.name } }));
            const name = 'Alimentary';
            const folder = yield service.createFolder(name);
            expect(googleDriveService.drive.files.list).toBeCalledWith({ "fields": "files(id, name, parents)", "q": `name='${googleDriveService.ROOT_FOLDER_NAME}' or name='${name}' and mimeType = 'application/vnd.google-apps.folder' and trashed = false` });
            expect(googleDriveService.drive.files.list).toBeCalledWith({ "fields": "files(id, name, parents)", "q": `name='${googleDriveService.ROOT_FOLDER_NAME}' and mimeType = 'application/vnd.google-apps.folder' and trashed = false` });
            expect(folder).toHaveProperty('key', '2');
            expect(folder).toHaveProperty("name", name);
        }));
        it('Doesn\'t create the folder because that folder already exists', () => __awaiter(void 0, void 0, void 0, function* () {
            const name = 'Alimentary';
            googleDriveService.drive.files.list.mockImplementation((opts) => ({ data: { files: [{ id: '1', name: 'Storage' }, { id: '2', name, parents: ['1'] }] } }));
            const folder = yield service.createFolder(name);
            expect(googleDriveService.drive.files.list).toBeCalledWith({ "fields": "files(id, name, parents)", "q": `name='${googleDriveService.ROOT_FOLDER_NAME}' or name='${name}' and mimeType = 'application/vnd.google-apps.folder' and trashed = false` });
            expect(googleDriveService.drive.files.list).toBeCalledTimes(1);
            expect(folder).toHaveProperty('key', '2');
            expect(folder).toHaveProperty("name", name);
        }));
    });
    describe('findFolderByPath', () => {
        /**
         * Happy paths
         * alimentary
         * alimentary/foods
         * rfitness
         * rstock
         * Aclaracion: el path "Storage" lo agrega el servicio internamente por configuracion
         */
        const folders = [
            {
                id: "0",
                name: 'drive'
            },
            {
                id: "1",
                name: googleDriveService.ROOT_FOLDER_NAME,
                parents: ["0"]
            },
            {
                id: "2",
                name: "alimentary",
                parents: ["1"]
            },
            {
                id: "10",
                name: "foods",
                parents: ["2"]
            },
            {
                id: "3",
                name: "rfitness",
                parents: ["1"]
            },
            {
                id: "4",
                name: "rstock",
                parents: ["1"]
            },
        ];
        beforeAll(() => {
            googleDriveService.drive.files.get.mockClear();
            googleDriveService.drive.files.list.mockClear();
            googleDriveService.drive.files.get.mockImplementation((opts) => {
                return {
                    data: folders.find(folder => folder.id === opts.fileId)
                };
            });
            googleDriveService.drive.files.list.mockImplementation((opts) => {
                const { q } = opts;
                const foundFolders = folders.filter(folder => q.includes(folder.name));
                return { data: { files: foundFolders } };
            });
        });
        it('returns null because folder doesn\'t exists', () => __awaiter(void 0, void 0, void 0, function* () {
            const result = yield googleDriveService.findByPath("not-exists");
            expect(result).toBe(null);
        }));
        it('returns root folder', () => __awaiter(void 0, void 0, void 0, function* () {
            const result = yield googleDriveService.findByPath("");
            expect(result.id).toBe("1");
        }));
        it('returns expected folder', () => __awaiter(void 0, void 0, void 0, function* () {
            const result = yield googleDriveService.findByPath("alimentary/foods");
            expect(result.id).toBe("10");
        }));
    });
    describe.skip('uploadMediaByUrl', () => {
        it('upload a new file in a specify path successfully', () => {
        });
    });
});
//# sourceMappingURL=googleDrive.service.test.js.map