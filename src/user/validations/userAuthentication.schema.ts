import Joi from 'joi';

export const userAuthenticationSchema = Joi.object(
    {
        username: Joi.string().max(100).required,
        //todo: ver
        password: Joi.string().max(16).required,
    }
)