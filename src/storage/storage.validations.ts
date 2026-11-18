import Joi from 'joi';
import {isSafeFileName, isSafeFolderPath} from "./file.safety";

/* Un `..` o una ruta absoluta escribirían fuera del almacenamiento. */
const folderPath = Joi.string().allow('').max(300).custom((value, helpers) =>
    isSafeFolderPath(value) ? value : helpers.message({custom: '"path" tiene que ser una carpeta relativa, sin ".." ni caracteres especiales'}));

const fileName = Joi.string().max(150).custom((value, helpers) =>
    isSafeFileName(value) ? value : helpers.message({custom: '"name" no puede tener "/", ".." ni caracteres especiales'}));

const remoteUrl = Joi.string().uri({scheme: ['http', 'https']}).max(4000);

export const createFolderSchema = Joi.object({
    name: fileName.required(),
    path: folderPath,
})

export const listFolderFilesSchema = Joi.object({
    path: folderPath,
})

export const uploadFileSchema = Joi.object({
    name: fileName.required(),
    url: remoteUrl.required(),
    path: folderPath,
})

export const uploadBase64FileSchema = Joi.object({
    name: fileName.required(),
    data: Joi.string().required().custom((value, helper) => {
        const fileRealLength = 3 * (value.length / 4);
        if ((fileRealLength / 1024 / 1024) > 150) {
            return helper.error("file.length")
        } else {
            return true
        }
    }),
    path: folderPath,
})

export const uploadVideoSchema = Joi.object({
    name: fileName.required(),
    url: remoteUrl.required(),
    path: folderPath,
})

export const uploadMultipartMediaSchema = Joi.object({
    name: fileName.required(),
    path: folderPath,
})
