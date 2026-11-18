import {Request, Response, NextFunction} from 'express';
import {createHash, timingSafeEqual} from 'crypto';
import {config} from "../core/config";
import {StorageError} from "../core/storage.error";

/* Se comparan los hashes: `timingSafeEqual` necesita largos iguales y así el tiempo
   de la comparación no revela cuántos caracteres de la key acertó quien prueba. */
const digest = (value: string) => createHash('sha256').update(value).digest();

export const isValidApiKey = (received: unknown): boolean =>
    !!config.apiKey && typeof received === 'string' && timingSafeEqual(digest(received), digest(config.apiKey));

export const apiKeyValidator = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    if (isValidApiKey(req.headers['x-api-key'])) {
        return next();
    }
    return next(new StorageError(401, 'x-api-key not provided or invalid', "Unauthorized"));
}
