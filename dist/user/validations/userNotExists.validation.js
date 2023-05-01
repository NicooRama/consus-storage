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
exports.userNotExists = void 0;
const alimentary_error_1 = require("../../core/alimentary.error");
const messages_1 = require("../../core/messages");
const user_model_1 = require("../user.model");
const userExists = (username) => __awaiter(void 0, void 0, void 0, function* () {
    const query = {
        username: { $regex: username, $options: 'i' }
    };
    return (yield user_model_1.UserModel.countDocuments(query)) > 0;
});
exports.userNotExists = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const { username } = req.body;
    if (yield userExists(username)) {
        return next(new alimentary_error_1.StorageError(400, 'User already exists', messages_1.Messages.USER_EXISTS));
    }
});
//# sourceMappingURL=userNotExists.validation.js.map