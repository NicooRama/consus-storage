"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StorageError = void 0;
class StorageError extends Error {
    constructor(status, message, friendlyMessage) {
        super(message);
        this.name = this.constructor.name;
        Error.captureStackTrace(this, this.constructor);
        this.status = status;
        this.friendlyMessage = friendlyMessage;
    }
}
exports.StorageError = StorageError;
//# sourceMappingURL=storage.error.js.map