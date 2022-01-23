import {Messages} from "../messages";
import {StorageError} from "../storage.error";

export const queryByUserId = (req, res, next) => {
    req.mongoParams.query.userId = req.user._id;
    next();
};

export const havePermissions = (model, paramIdKey = 'id', dbIdKey='_id') => async (req, res, next) => {
    const count = await model.countDocuments({userId: req.user._id, [dbIdKey]: req.params[paramIdKey]});
    count > 0 ? next() : next(new StorageError(403, 'User dosent has permissions', Messages.USER_UNAUTHORIZED))
};

export const insertUserIdToBody = (req, res, next) => {
    req.body.userId = req.user._id;
    next();
};