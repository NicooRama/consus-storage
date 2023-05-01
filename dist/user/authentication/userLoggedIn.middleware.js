"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userLoggedInMiddleware = void 0;
const alimentary_error_1 = require("../../core/alimentary.error");
const messages_1 = require("../../core/messages");
exports.userLoggedInMiddleware = (req, res, next) => {
    if (req.user) {
        next();
    }
    else {
        next(new alimentary_error_1.StorageError(400, 'user not logged in', messages_1.Messages.LOG_IN_REQUIRED));
    }
};
//# sourceMappingURL=userLoggedIn.middleware.js.map