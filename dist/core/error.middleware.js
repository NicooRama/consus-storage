"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createStorageErrorHandler = void 0;
const messages_1 = require("./messages");
exports.createStorageErrorHandler = (logger) => {
    return (error, req, res, next) => {
        switch (error.name) {
            case 'ProviderError':
                const providerError = error;
                logger.error(`Error found on provider request - Provider=${providerError.provider}`, {
                    req,
                    error: providerError.encapsulatedError,
                });
                return res.status(500).send(messages_1.Messages.DEFAULT_ERROR);
            case 'StorageError':
                const storageError = error;
                logger.error(`Internal error found`, {
                    req,
                    error,
                });
                return res.status(storageError.status).send(storageError.friendlyMessage);
            default:
                logger.error(`Unexpected error`, {
                    req,
                    error,
                });
                return res.status(500).send(messages_1.Messages.DEFAULT_ERROR);
        }
    };
};
//# sourceMappingURL=error.middleware.js.map