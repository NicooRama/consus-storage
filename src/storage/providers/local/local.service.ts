import {
    CreateFolderResponse,
    CreateFolderResult, ListFilesResponse,
    MulterFile,
    StorageService,
    UploadMediaFileResponse
} from "../../storage.interface";
import pathLib from 'path';

import fsCbs from 'fs';
import {StrUtils} from "@consus/js-utils";
import {config} from "../../../core/config";
import {checkMedia, fileNameFor, InvalidFileError, isSafeFileName, isSafeFolderPath, resolveInside} from "../../file.safety";
import {fetchRemoteFile} from "../../remote.fetch";

const fs = fsCbs.promises;

export class LocalStorageService implements StorageService {
    keyName = 'LOCAL_STORAGE';
    rootPath = config.rootPath;
    host = config.host;

    constructor() {
    }

    private generateKey = (path: string) => {
        return StrUtils.removeAccents(path)
            .replace(/\./g, '-').replace(/\//g, '-').replace(/\\/g, '-').trim().replace(/ /g, '-').toLowerCase();
    }

    /* Toda ruta pasa por acá: si un `path` o un `name` intentan salir de la raíz (`..`), falla. */
    private getAbsolutePath = (path: string, name?: string) => {
        if (!isSafeFolderPath(path)) throw new InvalidFileError(`Carpeta inválida: ${path}`);
        return resolveInside(this.rootPath, path || '', name || '');
    }

    // Ensure the destination folder exists before writing. Uploads can target a
    // nested path (e.g. Miscellaneous/Games/other-games) whose subfolder was
    // never created via createFolder, which otherwise fails the write with ENOENT.
    private ensureParentDir = async (absolutePath: string) => {
        await fs.mkdir(pathLib.dirname(absolutePath), {recursive: true});
    }

    createFolder = async (name: string, pathTo?: string): Promise<CreateFolderResponse> => {
        if (!isSafeFileName(name)) throw new InvalidFileError(`Nombre de carpeta inválido: ${name}`);
        const relativePath = pathLib.join(pathTo || '', name);
        const absolutePath = this.getAbsolutePath(pathTo || '', name);
        const key = this.generateKey(relativePath);
        const resultPath = await fs.mkdir(absolutePath, {recursive: true});
        if(!resultPath) {
            return {
                name,
                key,
                result: CreateFolderResult.NOT_MODIFIED
            }
        }

        return {
            name,
            key,
            result: CreateFolderResult.CREATED
        }
    }

    generateLink = (path: string) => {
        return `${this.host}/${path}`;
    }

    /**
     * Guarda el archivo con la extensión de su contenido (ver `file.safety.ts`).
     * `writeFile` y no `appendFile`: volver a subir con el mismo nombre lo reemplaza
     * en vez de pegarle los bytes nuevos al final del viejo.
     */
    private save = async (name: string, pathTo: string, buffer: Buffer): Promise<UploadMediaFileResponse> => {
        const media = checkMedia(buffer);
        const fileName = fileNameFor(name, media);
        const relativePath = pathLib.join(pathTo || '', fileName);
        const absolutePath = this.getAbsolutePath(pathTo || '', fileName);
        const key = this.generateKey(relativePath);
        await this.ensureParentDir(absolutePath);
        await fs.writeFile(absolutePath, buffer);
        const link = this.generateLink(relativePath);
        return {
            name: fileName,
            key,
            previewLink: link,
            relativePath: `/${relativePath}`,
            link: link
        }
    }

    uploadMediaByUrl = async (name: string, pathTo: string, url: string): Promise<UploadMediaFileResponse> => {
        return this.save(name, pathTo, await fetchRemoteFile(url));
    }

    uploadMediaByBase64 = async (name: string, pathTo: string, base64: string): Promise<UploadMediaFileResponse> => {
        const matches = base64.match(/^data:([A-Za-z0-9\-+/.]+);base64,([\s\S]+)$/);
        if (!matches) {
            throw new InvalidFileError('Invalid base64 format. Expected format: data:[mediatype];base64,[data]');
        }
        return this.save(name, pathTo, Buffer.from(matches[2], 'base64'));
    }

    uploadMediaMultipart = async (name: string, file: MulterFile, pathTo: string): Promise<UploadMediaFileResponse> => {
        return this.save(name, pathTo, file.buffer);
    }

    /* Una carpeta que todavía no existe (p. ej. la de un usuario que nunca subió nada) está vacía, no es un error. */
    listFiles = async (path: string): Promise<ListFilesResponse> => {
        let filesAndFolders: string[];
        try {
            filesAndFolders = await fs.readdir(this.getAbsolutePath(path));
        } catch (e: any) {
            if (e?.code === 'ENOENT') return [];
            throw e;
        }
        const files = filesAndFolders.filter(file => fsCbs.statSync(this.getAbsolutePath(path, file)).isFile());
        return files.map(file => ({
            name: file,
            key: this.generateKey(pathLib.join(path, file)),
            previewLink: this.generateLink(pathLib.join(path, file)),
        }));
    }
}
