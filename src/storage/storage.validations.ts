import Joi from 'joi';

export const createFolderSchema = Joi.object({
    name: Joi.string().max(100).required(),
    path: Joi.string(), //validar que tenga formato de path
})

export const listFolderFilesSchema = Joi.object({
    path: Joi.string(), //validar que tenga formato de path
})

export const uploadFileSchema = Joi.object({
    name: Joi.string().max(100).required(),
    url: Joi.string().uri().required(),
    path: Joi.string(), //validar que tenga formato de path
})
