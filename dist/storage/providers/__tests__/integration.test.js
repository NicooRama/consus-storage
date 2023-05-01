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
const googleDrive_service_1 = require("../googleDrive.service");
describe('integration', () => {
    const service = new googleDrive_service_1.GoogleDriveService();
    const url1 = 'https://us.123rf.com/450wm/outchill/outchill1712/outchill171201487/91259550-ejemplo-texto-escrito-en-sello-con-textura-vintage-de-goma-redonda-amarilla-.jpg';
    const url2 = 'https://uploadgerencie.com/imagenes/combinacion-negocios-ejemplos.png';
    describe.skip('uploadMediaByUrl', () => {
        it('upload an img file', () => __awaiter(void 0, void 0, void 0, function* () {
            const result = yield service.uploadMediaByUrl('example3.jpg', "Alimentary/Foods", url2);
        }));
    });
});
//# sourceMappingURL=integration.test.js.map