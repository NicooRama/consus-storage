import mongoose from 'mongoose';
import {config} from "./config";
import {logger} from "./logger";
import {Result} from "@consus/node-core";

const START_DB_ACTION = 'START_DB';

export const connectToMongo = () => {
    logger.info('Starting database connection...', {action: START_DB_ACTION, result: Result.IN_PROGRESS});
    /* mongoose 6: las opciones de antes (useNewUrlParser, etc.) ya son el default y no se aceptan. */
    mongoose.connect(config.mongoUri)
        .then(() => logger.info('Database connection started...', {action: START_DB_ACTION, result: Result.SUCCESS}))
        .catch(error => logger.error('Error ocurred on mongo connection', {error}));
}
