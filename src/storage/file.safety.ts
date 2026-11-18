import pathLib from 'path';

/**
 * Qué se puede guardar y con qué nombre.
 *
 * Los archivos se sirven desde el mismo dominio que las apps (kaizenrecord.com):
 * un HTML o un script guardado acá correría con ese origen y podría leer las
 * sesiones de todas. Por eso el tipo sale del contenido (la firma de los primeros
 * bytes), nunca del nombre ni del mimetype que manda el cliente, y la extensión
 * con la que se guarda es siempre la del contenido detectado.
 */
export type MediaKind = 'image' | 'audio' | 'video' | 'document';

export interface DetectedMedia {
    kind: MediaKind;
    extension: string;
    mimetype: string;
}

export const MAX_BYTES: Record<MediaKind, number> = {
    image: 20 * 1024 * 1024,
    audio: 150 * 1024 * 1024,
    video: 150 * 1024 * 1024,
    document: 20 * 1024 * 1024,
};

/** Error de lo que mandó el cliente: el controller lo responde con `status`. */
export class InvalidFileError extends Error {
    constructor(message: string, public status = 400) {
        super(message);
        this.name = 'InvalidFileError';
    }
}

const ascii = (buffer: Buffer, start: number, end: number) => buffer.subarray(start, end).toString('latin1');

/** El SVG es texto: se reconoce si, salteando la declaración XML y comentarios, arranca con `<svg`. */
const isSvg = (buffer: Buffer) => {
    const head = buffer.subarray(0, 2048).toString('utf8').replace(/^﻿/, '');
    const stripped = head.replace(/^\s*(<\?xml[^>]*>\s*)?(<!--[\s\S]*?-->\s*|<!DOCTYPE[^>]*>\s*)*/i, '');
    return /^<svg[\s>]/i.test(stripped);
};

/** Detecta el tipo por la firma del archivo. `null` si no es ninguno de los permitidos. */
export const detectMedia = (buffer: Buffer): DetectedMedia | null => {
    if (!buffer || buffer.length < 4) return null;
    const b = buffer;
    if (b[0] === 0x89 && ascii(b, 1, 4) === 'PNG') return {kind: 'image', extension: 'png', mimetype: 'image/png'};
    if (b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF) return {kind: 'image', extension: 'jpg', mimetype: 'image/jpeg'};
    if (ascii(b, 0, 4) === 'GIF8') return {kind: 'image', extension: 'gif', mimetype: 'image/gif'};
    if (ascii(b, 0, 4) === 'RIFF' && ascii(b, 8, 12) === 'WEBP') return {kind: 'image', extension: 'webp', mimetype: 'image/webp'};
    if (ascii(b, 0, 4) === 'RIFF' && ascii(b, 8, 12) === 'WAVE') return {kind: 'audio', extension: 'wav', mimetype: 'audio/wav'};
    if (ascii(b, 4, 8) === 'ftyp') {
        const brand = ascii(b, 8, 12);
        if (brand === 'avif' || brand === 'avis') return {kind: 'image', extension: 'avif', mimetype: 'image/avif'};
        if (brand === 'qt  ') return {kind: 'video', extension: 'mov', mimetype: 'video/quicktime'};
        if (brand === 'M4A ' || brand === 'M4B ') return {kind: 'audio', extension: 'm4a', mimetype: 'audio/mp4'};
        return {kind: 'video', extension: 'mp4', mimetype: 'video/mp4'};
    }
    // WebM/Matroska: las grabaciones del navegador (MediaRecorder) son audio en este contenedor.
    if (b[0] === 0x1A && b[1] === 0x45 && b[2] === 0xDF && b[3] === 0xA3) return {kind: 'video', extension: 'webm', mimetype: 'video/webm'};
    if (ascii(b, 0, 4) === 'OggS') return {kind: 'audio', extension: 'ogg', mimetype: 'audio/ogg'};
    if (ascii(b, 0, 4) === 'fLaC') return {kind: 'audio', extension: 'flac', mimetype: 'audio/flac'};
    if (ascii(b, 0, 3) === 'ID3' || (b[0] === 0xFF && (b[1] & 0xE0) === 0xE0)) return {kind: 'audio', extension: 'mp3', mimetype: 'audio/mpeg'};
    if (ascii(b, 0, 5) === '%PDF-') return {kind: 'document', extension: 'pdf', mimetype: 'application/pdf'};
    if (isSvg(b)) return {kind: 'image', extension: 'svg', mimetype: 'image/svg+xml'};
    return null;
};

/** Valida el contenido y su tamaño; devuelve el tipo detectado. */
export const checkMedia = (buffer: Buffer): DetectedMedia => {
    const media = detectMedia(buffer);
    if (!media) {
        throw new InvalidFileError('El archivo no es una imagen, un audio, un video ni un PDF', 415);
    }
    if (buffer.length > MAX_BYTES[media.kind]) {
        throw new InvalidFileError(`El archivo supera el máximo de ${MAX_BYTES[media.kind] / 1024 / 1024} MB`, 413);
    }
    return media;
};

const UNSAFE_SEGMENT = /[\\\0:*?"<>|]/;

/** Una carpeta relativa (`Fitness/Exercises`): sin `..`, sin rutas absolutas ni caracteres raros. */
export const isSafeFolderPath = (path?: string | null): boolean => {
    if (path === undefined || path === null || path === '') return true;
    if (typeof path !== 'string' || path.length > 300 || path.startsWith('/')) return false;
    return path.split('/').every(segment => segment !== '' && segment !== '.' && segment !== '..' && !UNSAFE_SEGMENT.test(segment));
};

/** Un nombre de archivo: un solo segmento, sin separadores ni `..`. */
export const isSafeFileName = (name?: string | null): boolean =>
    typeof name === 'string' && name.length > 0 && name.length <= 150 && name !== '.' && name !== '..'
    && !name.includes('/') && !UNSAFE_SEGMENT.test(name);

/**
 * El nombre con la extensión del contenido. Si el nombre ya trae una extensión
 * (`foto.jpg`, `x.html`) se reemplaza: la que vale es la del archivo real.
 */
export const fileNameFor = (name: string, media: DetectedMedia): string => {
    if (!isSafeFileName(name)) throw new InvalidFileError(`Nombre de archivo inválido: ${name}`);
    const base = name.replace(/\.[a-z][a-z0-9]{0,4}$/i, '');
    const extension = media.extension === 'jpg' && /\.jpeg$/i.test(name) ? 'jpeg' : media.extension;
    return `${base}.${extension}`;
};

/** La ruta absoluta dentro de `root`. Si por cualquier motivo cae afuera, falla. */
export const resolveInside = (root: string, ...parts: string[]): string => {
    const base = pathLib.resolve(root);
    const absolute = pathLib.resolve(base, ...parts.filter(Boolean));
    if (absolute !== base && !absolute.startsWith(base + pathLib.sep)) {
        throw new InvalidFileError('La ruta queda fuera del almacenamiento');
    }
    return absolute;
};
