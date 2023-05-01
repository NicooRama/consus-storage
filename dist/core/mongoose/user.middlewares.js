"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.insertUserIdToBody = exports.havePermissions = exports.queryByUserId = void 0;
const messages_1 = require("../messages");
const storage_error_1 = require("../storage.error");
exports.queryByUserId = (req, res, next) => {
    req.mongoParams.query.userId = req.user._id;
    next();
};
exports.havePermissions = (model, paramIdKey = 'id', dbIdKey = '_id') => (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const count = yield model.countDocuments({ userId: req.user._id, [dbIdKey]: req.params[paramIdKey] });
    count > 0 ? next() : next(new storage_error_1.StorageError(403, 'User dosent has permissions', messages_1.Messages.USER_UNAUTHORIZED));
});
exports.insertUserIdToBody = (req, res, next) => {
    req.body.userId = req.user._id;
    next();
};
//# sourceMappingURL=user.middlewares.js.map