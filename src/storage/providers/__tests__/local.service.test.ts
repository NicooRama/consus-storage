import { LocalStorageService } from '../local/local.service';
import { CreateFolderResult, MulterFile } from '../../storage.interface';
import fs from 'fs';
import path from 'path';
import { config } from '../../../core/config';

const testRootPath = path.join(__dirname, '__test_files__');

const cleanFiles = async () => {
    try {
        const files = await fs.promises.readdir(testRootPath);
        for (const file of files) {
            const filePath = path.join(testRootPath, file);
            const stat = await fs.promises.stat(filePath);
            if (stat.isDirectory()) {
                await fs.promises.rm(filePath, { recursive: true, force: true });
            } else {
                await fs.promises.unlink(filePath);
            }
        }
    } catch (error) {
        // Ignore errors during cleanup
    }
}

describe('LocalStorageService - Integration Tests', () => {
    let service: LocalStorageService;

    beforeAll(async () => {
        // Create test directory
        await cleanFiles();
        await fs.promises.mkdir(testRootPath, { recursive: true });
    });

    beforeEach(() => {
        service = new LocalStorageService();
        // Override rootPath for testing
        (service as any).rootPath = testRootPath;
    });

    afterEach(async () => {
        await cleanFiles();
    });

    afterAll(async () => {
        // Remove test directory
        try {
            await fs.promises.rm(testRootPath, { recursive: true, force: true });
        } catch (error) {
            // Ignore errors
        }
    });

    describe('createFolder', () => {
        it('should create a new folder successfully', async () => {
            const folderName = 'TestFolder';
            const pathTo = 'uploads';
            const expectedPath = path.join(testRootPath, pathTo, folderName);

            const result = await service.createFolder(folderName, pathTo);

            expect(result).toEqual({
                name: folderName,
                key: expect.any(String),
                result: CreateFolderResult.CREATED,
            });
            expect(result.key).toContain('testfolder');

            // Verify folder was actually created
            const exists = fs.existsSync(expectedPath);
            expect(exists).toBe(true);
        });

        it('should return NOT_MODIFIED when folder already exists', async () => {
            const folderName = 'ExistingFolder';
            const pathTo = 'uploads';
            const expectedPath = path.join(testRootPath, pathTo, folderName);

            // Create folder first
            await fs.promises.mkdir(expectedPath, { recursive: true });

            // Try to create again
            const result = await service.createFolder(folderName, pathTo);

            expect(result).toEqual({
                name: folderName,
                key: expect.any(String),
                result: CreateFolderResult.NOT_MODIFIED,
            });
        });

        it('should create folder in root when pathTo is not provided', async () => {
            const folderName = 'RootFolder';
            const expectedPath = path.join(testRootPath, folderName);

            const result = await service.createFolder(folderName);

            expect(result.result).toBe(CreateFolderResult.CREATED);

            // Verify folder was actually created in root
            const exists = fs.existsSync(expectedPath);
            expect(exists).toBe(true);
        });

        it('should generate key without accents and special characters', async () => {
            const folderName = 'Carpeta con Ñ y Áccéntos';

            const result = await service.createFolder(folderName);

            expect(result.key).not.toContain('ñ');
            expect(result.key).not.toContain('á');
            expect(result.key).not.toContain(' ');
            expect(result.key).toMatch(/^[a-z0-9-]+$/);
        });
    });

    describe('generateLink', () => {
        it('should generate correct link with host and path', () => {
            const testPath = 'uploads/test.jpg';
            const link = service.generateLink(testPath);

            expect(link).toBe(`${config.host}/${testPath}`);
        });
    });

    describe('uploadMediaByUrl', () => {
        it('should upload media file from URL successfully', async () => {
            const fileName = 'test-image.jpg';
            const pathTo = 'uploads';
            const url = 'https://media.istockphoto.com/id/627795510/photo/example.jpg?s=612x612&w=0&k=20&c=lpUf5rjPVd6Kl_M6heqC8sUncR4FLmtsRzeYdTr5X_I=';

            // Create uploads directory
            await fs.promises.mkdir(path.join(testRootPath, pathTo), { recursive: true });

            const result = await service.uploadMediaByUrl(fileName, pathTo, url);

            expect(result).toEqual({
                name: fileName,
                key: expect.any(String),
                previewLink: expect.stringContaining(fileName),
                relativePath: expect.stringContaining(fileName),
                link: expect.stringContaining(fileName),
            });

            // Verify file was actually created
            const filePath = path.join(testRootPath, pathTo, fileName);
            const exists = fs.existsSync(filePath);
            expect(exists).toBe(true);

            // Verify file has content
            const stats = await fs.promises.stat(filePath);
            expect(stats.size).toBeGreaterThan(0);
        }, 10000);

        it('should upload media file with extension from URL successfully', async () => {
            const fileName = 'test-image';
            const pathTo = 'uploads';
            const url = 'https://media.istockphoto.com/id/627795510/photo/example.jpg?s=612x612&w=0&k=20&c=lpUf5rjPVd6Kl_M6heqC8sUncR4FLmtsRzeYdTr5X_I=';

            // Create uploads directory
            await fs.promises.mkdir(path.join(testRootPath, pathTo), { recursive: true });

            const result = await service.uploadMediaByUrl(fileName, pathTo, url);

            const fileNameWithExtension = `${fileName}.jpg`;

            expect(result).toEqual({
                name: fileNameWithExtension,
                key: expect.any(String),
                previewLink: expect.stringContaining(fileNameWithExtension),
                relativePath: expect.stringContaining(fileNameWithExtension),
                link: expect.stringContaining(fileNameWithExtension),
            });

            // Verify file was actually created
            const filePath = path.join(testRootPath, pathTo, fileNameWithExtension);
            const exists = fs.existsSync(filePath);
            expect(exists).toBe(true);

            // Verify file has content
            const stats = await fs.promises.stat(filePath);
            expect(stats.size).toBeGreaterThan(0);
        }, 10000);
    });

    describe('uploadMediaByBase64', () => {
        it('should upload media file from base64 string successfully', async () => {
            const fileName = 'test-image.jpg';
            const pathTo = 'uploads';
            // Real 1x1 red pixel JPEG
            const base64 = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwAA8A/9k=';

            // Create uploads directory
            await fs.promises.mkdir(path.join(testRootPath, pathTo), { recursive: true });

            const result = await service.uploadMediaByBase64(fileName, pathTo, base64);

            expect(result).toEqual({
                name: fileName,
                key: expect.any(String),
                previewLink: expect.stringContaining(fileName),
                relativePath: expect.stringContaining(fileName),
                link: expect.stringContaining(fileName),
            });

            // Verify file was actually created
            const filePath = path.join(testRootPath, pathTo, fileName);
            const exists = fs.existsSync(filePath);
            expect(exists).toBe(true);

            // Verify file has content
            const stats = await fs.promises.stat(filePath);
            expect(stats.size).toBeGreaterThan(0);
        });

        it('should auto-detect extension from MIME type when not present', async () => {
            const fileName = 'test-image';
            const pathTo = 'uploads';
            // Real 1x1 transparent PNG
            const base64 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

            // Create uploads directory
            await fs.promises.mkdir(path.join(testRootPath, pathTo), { recursive: true });

            const result = await service.uploadMediaByBase64(fileName, pathTo, base64);

            expect(result.name).toBe('test-image.png');

            // Verify file was created with correct extension
            const filePath = path.join(testRootPath, pathTo, 'test-image.png');
            const exists = fs.existsSync(filePath);
            expect(exists).toBe(true);
        });

        it('should create the destination folder when it does not exist yet', async () => {
            const fileName = 'kingler_grid_x10.png';
            // Nested path whose subfolder was never created via createFolder.
            const pathTo = 'Miscellaneous/Games/other-games';
            // Real 1x1 transparent PNG
            const base64 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

            // Intentionally do NOT mkdir pathTo — the upload must create it.
            const result = await service.uploadMediaByBase64(fileName, pathTo, base64);

            expect(result.name).toBe(fileName);

            const filePath = path.join(testRootPath, pathTo, fileName);
            expect(fs.existsSync(filePath)).toBe(true);

            const stats = await fs.promises.stat(filePath);
            expect(stats.size).toBeGreaterThan(0);
        });

        it('should throw error for invalid base64 format', async () => {
            const fileName = 'test-image.jpg';
            const pathTo = 'uploads';
            const invalidBase64 = 'invalid-base64-string';

            await expect(
                service.uploadMediaByBase64(fileName, pathTo, invalidBase64)
            ).rejects.toThrow('Invalid base64 format');
        });

        it('should handle video MIME types correctly', async () => {
            const fileName = 'test-video';
            const pathTo = 'uploads';
            const base64 = 'data:video/mp4;base64,AAAAIGZ0eXBpc29t';

            // Create uploads directory
            await fs.promises.mkdir(path.join(testRootPath, pathTo), { recursive: true });

            const result = await service.uploadMediaByBase64(fileName, pathTo, base64);

            expect(result.name).toBe('test-video.mp4');

            // Verify file was created
            const filePath = path.join(testRootPath, pathTo, 'test-video.mp4');
            const exists = fs.existsSync(filePath);
            expect(exists).toBe(true);
        });

        it('should handle audio MIME types correctly', async () => {
            const fileName = 'test-audio';
            const pathTo = 'uploads';
            const base64 = 'data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAA=';

            // Create uploads directory
            await fs.promises.mkdir(path.join(testRootPath, pathTo), { recursive: true });

            const result = await service.uploadMediaByBase64(fileName, pathTo, base64);

            expect(result.name).toBe('test-audio.mp3');

            // Verify file was created
            const filePath = path.join(testRootPath, pathTo, 'test-audio.mp3');
            const exists = fs.existsSync(filePath);
            expect(exists).toBe(true);
        });
    });

    describe('uploadMediaMultipart', () => {
        /* Los primeros bytes de un MP4 y de un WebM: el tipo se detecta por la firma. */
        const MP4 = Buffer.concat([Buffer.from('000000206674797069736f6d', 'hex'), Buffer.from('mock video data')]);
        const WEBM = Buffer.concat([Buffer.from('1a45dfa3', 'hex'), Buffer.from('mock webm data')]);
        const file = (buffer: Buffer, originalname = 'original-video.mp4'): MulterFile => ({
            fieldname: 'file', originalname, encoding: '7bit', mimetype: 'video/mp4', buffer, size: buffer.length,
        });

        beforeEach(async () => {
            await fs.promises.mkdir(path.join(testRootPath, 'uploads'), { recursive: true });
        });

        it('should upload video from multipart file successfully', async () => {
            const result = await service.uploadMediaMultipart('test-video.mp4', file(MP4), 'uploads');

            expect(result).toEqual({
                name: 'test-video.mp4',
                key: expect.any(String),
                previewLink: expect.stringContaining('test-video.mp4'),
                relativePath: expect.stringContaining('test-video.mp4'),
                link: expect.stringContaining('test-video.mp4'),
            });
            const content = await fs.promises.readFile(path.join(testRootPath, 'uploads', 'test-video.mp4'));
            expect(content.equals(MP4)).toBe(true);
        });

        it('detecta la extensión por el contenido cuando el nombre no la trae', async () => {
            const result = await service.uploadMediaMultipart('test-video', file(WEBM), 'uploads');
            expect(result.name).toBe('test-video.webm');
            expect(fs.existsSync(path.join(testRootPath, 'uploads', 'test-video.webm'))).toBe(true);
        });

        it('mantiene la extensión del nombre si coincide con el contenido', async () => {
            const result = await service.uploadMediaMultipart('test-video.webm', file(WEBM), 'uploads');
            expect(result.name).toBe('test-video.webm');
        });

        it('reemplaza una extensión que no coincide con el contenido (un .html no se guarda como .html)', async () => {
            const result = await service.uploadMediaMultipart('pagina.html', file(MP4, 'pagina.html'), 'uploads');
            expect(result.name).toBe('pagina.mp4');
            expect(fs.existsSync(path.join(testRootPath, 'uploads', 'pagina.html'))).toBe(false);
        });

        it('rechaza lo que no es imagen, audio, video ni PDF', async () => {
            const html = Buffer.from('<html><script>alert(1)</script></html>');
            await expect(service.uploadMediaMultipart('x', file(html, 'x.html'), 'uploads'))
                .rejects.toMatchObject({name: 'InvalidFileError', status: 415});
        });

        it('volver a subir con el mismo nombre reemplaza el archivo (no lo concatena)', async () => {
            await service.uploadMediaMultipart('mismo.mp4', file(MP4), 'uploads');
            await service.uploadMediaMultipart('mismo.mp4', file(MP4), 'uploads');
            const content = await fs.promises.readFile(path.join(testRootPath, 'uploads', 'mismo.mp4'));
            expect(content.length).toBe(MP4.length);
        });

        it.each([
            ['../../afuera', 'uploads'],
            ['ok', '../..'],
            ['ok', '/etc'],
            ['ok', 'uploads/../../..'],
            ['a/b', 'uploads'],
        ])('no escribe fuera del almacenamiento (name=%s, path=%s)', async (name, pathTo) => {
            await expect(service.uploadMediaMultipart(name, file(MP4), pathTo))
                .rejects.toMatchObject({name: 'InvalidFileError'});
        });
    });

    describe('uploadMediaByUrl (SSRF)', () => {
        it.each([
            'http://127.0.0.1:9614/storage/api/health',
            'http://localhost/',
            'http://169.254.169.254/latest/meta-data/',
            'http://10.0.0.1/',
            'http://[::1]/',
        ])('no descarga de una dirección interna: %s', async (url) => {
            await expect(service.uploadMediaByUrl('x', 'uploads', url)).rejects.toMatchObject({name: 'InvalidFileError'});
        });

        it('no descarga con un protocolo que no sea http/https', async () => {
            await expect(service.uploadMediaByUrl('x', 'uploads', 'file:///etc/passwd')).rejects.toMatchObject({name: 'InvalidFileError'});
        });
    });

    describe('listFiles', () => {
        it('should list all files in a directory', async () => {
            const pathTo = 'uploads';
            const uploadsPath = path.join(testRootPath, pathTo);

            await fs.promises.mkdir(uploadsPath, { recursive: true });
            await fs.promises.writeFile(path.join(uploadsPath, 'file1.jpg'), 'test content 1');
            await fs.promises.writeFile(path.join(uploadsPath, 'file2.png'), 'test content 2');
            await fs.promises.mkdir(path.join(uploadsPath, 'folder1'), { recursive: true });

            const result = await service.listFiles(pathTo);

            expect(result).toHaveLength(2);
            expect(result.map(r => r.name).sort()).toEqual(['file1.jpg', 'file2.png']);
        });

        it('should return empty array for empty directory', async () => {
            const pathTo = 'empty-folder';
            const emptyPath = path.join(testRootPath, pathTo);

            await fs.promises.mkdir(emptyPath, { recursive: true });

            const result = await service.listFiles(pathTo);

            expect(result).toEqual([]);
        });

        it('should return empty array for a folder that does not exist yet', async () => {
            const result = await service.listFiles('never-created/user_1');

            expect(result).toEqual([]);
        });

        it('should still reject paths that escape the root', async () => {
            await expect(service.listFiles('../outside')).rejects.toThrow();
        });

        it('should filter out directories and only return files', async () => {
            const pathTo = 'mixed-content';
            const mixedPath = path.join(testRootPath, pathTo);

            await fs.promises.mkdir(mixedPath, { recursive: true });
            await fs.promises.writeFile(path.join(mixedPath, 'file1.jpg'), 'content 1');
            await fs.promises.mkdir(path.join(mixedPath, 'subfolder'), { recursive: true });
            await fs.promises.writeFile(path.join(mixedPath, 'file2.png'), 'content 2');
            await fs.promises.mkdir(path.join(mixedPath, 'another-folder'), { recursive: true });

            const result = await service.listFiles(pathTo);

            expect(result).toHaveLength(2);
            expect(result.every(item => item.name.includes('file'))).toBe(true);
            expect(result.map(r => r.name).sort()).toEqual(['file1.jpg', 'file2.png']);
        });
    });
});
