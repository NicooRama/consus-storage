import Joi from 'joi';

export const createFolderSchema = Joi.object({
    name: Joi.string().max(100).required(),
    path: Joi.string().allow(''), //validar que tenga formato de path
})

export const listFolderFilesSchema = Joi.object({
    path: Joi.string().allow(''), //validar que tenga formato de path
})

export const uploadFileSchema = Joi.object({
    name: Joi.string().max(100).required(),
    url: Joi.string().uri().required(),
    path: Joi.string().allow(''), //validar que tenga formato de path
})

export const uploadBase64FileSchema = Joi.object({
    name: Joi.string().max(100).required(),
    data: Joi.string().required().custom((value, helper) => {
        const fileRealLength = 3 * (value.length / 4);
        // Increased limit from 5MB to 50MB to accommodate video files
        if ((fileRealLength / 1024 / 1024) > 50) {
            return helper.error("file.length")
        } else {
            return true
        }

    }),
    path: Joi.string().allow(''), //validar que tenga formato de path
})

export const uploadVideoSchema = Joi.object({
    name: Joi.string().max(100).required(),
    url: Joi.string().uri().required(),
    path: Joi.string().allow(''), //validar que tenga formato de path
})



export const uploadMultipartVideoSchema = Joi.object({
    path: Joi.string().allow(''), //validar que tenga formato de path
})
