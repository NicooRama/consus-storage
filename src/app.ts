import express from 'express';
import compression from "compression";
import bodyParser from "body-parser";
import helmet from "helmet";
import {rateLimit} from "express-rate-limit";
import * as swaggerUi from 'swagger-ui-express';
import pathLib from 'path';
import {config} from "./core/config";
import {logger} from "./core/logger";
import {logId, Result} from "@consus/node-core";
import {createErrorHandlerMiddleware} from "@consus/node-core";
import {createStorageErrorHandler} from "./core/error.middleware";
import {storageRouter} from "./storage/storage.router";
import {apiKeyValidator, isValidApiKey} from "./shared/apiKey.validator";
import {swaggerDefinition} from "./swagger/swagger";
import {connectToMongo} from "./core/mongo";
import {LocalStorageService} from "./storage/providers/local/local.service";

const baseUrl = '/storage';
const apiBaseUrl = `${baseUrl}/api`;

export const app = express();

/* En producción hay un proxy adelante (nginx, y la red de Docker): se le cree el
   X-Forwarded-For solo a ese, así el rate limit ve la IP real y no se puede falsear. */
app.set('trust proxy', 'loopback, uniquelocal');

/* Lo que se sabe mostrar en el navegador; cualquier otra cosa se descarga. */
const INLINE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.avif', '.svg', '.mp4', '.mov', '.webm', '.mp3', '.m4a', '.ogg', '.wav', '.flac']);

/**
 * Los archivos se sirven desde el dominio de las apps (kaizenrecord.com). Aunque
 * alguno tuviera HTML o un SVG con scripts, acá no corre nada: la CSP con
 * `sandbox` lo aísla del origen y `nosniff` impide que el navegador adivine el tipo.
 * `cross-origin` porque stocke.ar y otras apps muestran estas imágenes.
 */
app.use(`${baseUrl}/public`, express.static(config.rootPath, {
    index: false,
    dotfiles: 'ignore',
    setHeaders: (res, filePath) => {
        res.setHeader('X-Content-Type-Options', 'nosniff');
        res.setHeader('Content-Security-Policy', "default-src 'none'; img-src 'self' data:; media-src 'self'; style-src 'unsafe-inline'; sandbox");
        res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
        if (!INLINE_EXTENSIONS.has(pathLib.extname(filePath).toLowerCase())) {
            res.setHeader('Content-Disposition', 'attachment');
        }
    },
}));

connectToMongo();

/* La API la usan los servers de las apps, no un navegador: sin CORS. La CSP queda
   apagada porque la documentación (swagger-ui) usa scripts en línea. */
app.use(helmet({contentSecurityPolicy: false, strictTransportSecurity: false}));
app.use(compression());
app.use(logId);

/* Quien prueba keys: 20 intentos fallidos por IP cada 15 minutos. Los pedidos con
   la key correcta no cuentan ni se frenan: nadie puede bloquear a las apps. */
app.use(rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    skip: req => isValidApiKey(req.headers['x-api-key']),
    message: {status: 429, title: 'Too Many Requests', detail: 'Demasiados intentos con una API key inválida'},
}));

/* La key antes de leer el body: sin ella nadie puede mandar 150 MB. */
app.use(apiKeyValidator);
app.use(bodyParser.urlencoded({extended: false, limit: '1mb'}));
app.use(bodyParser.json({limit: '150mb'}));

app.use(`${apiBaseUrl}/documentation`, swaggerUi.serve, swaggerUi.setup(swaggerDefinition));
// app.use('/api/storage', storageRouter(new GoogleDriveService()));
app.use(`${apiBaseUrl}/storage`, storageRouter(new LocalStorageService()));

app.get(`${apiBaseUrl}/health`, (_, res) => {
    res.json({status: "UP"})
});

app.use(createErrorHandlerMiddleware(logger));
app.use(createStorageErrorHandler(logger));

export const server = app.listen(config.port, () => {
    logger.info(`Storage API listening`, {
        action: 'SERVER_START',
        result: Result.SUCCESS,
        params: {
            mode: process.env.NODE_ENV || 'development',
            port: config.port,
            rootPath: config.rootPath,
            apiKey: config.apiKey.substring(0, 4) + '...'
        }
    });
});
