import {StorageError} from "../../core/alimentary.error";
import {Messages} from "../../core/messages";

export const userLoggedInMiddleware = (req, res, next) => {
    if (req.user) {
        next();
    } else {
        next(new StorageError(400, 'user not logged in', Messages.LOG_IN_REQUIRED));
    }
};