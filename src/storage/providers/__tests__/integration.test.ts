import {StorageService} from "../../storage.interface";
import {GoogleDriveService} from "../googleDrive.service";

describe('integration', () => {
    const service: StorageService = new GoogleDriveService();

    const url1 = 'https://us.123rf.com/450wm/outchill/outchill1712/outchill171201487/91259550-ejemplo-texto-escrito-en-sello-con-textura-vintage-de-goma-redonda-amarilla-.jpg';
    const url2 = 'https://uploadgerencie.com/imagenes/combinacion-negocios-ejemplos.png';

    describe.skip('uploadMediaByUrl', () => {
        it('upload an img file', async () => {
            const result = await service.uploadMediaByUrl('example3.jpg',
                "Alimentary/Foods",
                url2);
        })
    })
})
