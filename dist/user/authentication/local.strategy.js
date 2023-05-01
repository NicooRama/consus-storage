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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.localStrategy = void 0;
const user_model_1 = require("../user.model");
const passport_1 = __importDefault(require("passport"));
const passport_local_1 = require("passport-local");
const storage_error_1 = require("../../core/storage.error");
const messages_1 = require("../../core/messages");
function localStrategy() {
    passport_1.default.use(new passport_local_1.Strategy({
        usernameField: 'username',
        passwordField: 'password'
    }, (username, password, done) => {
        (function login() {
            return __awaiter(this, void 0, void 0, function* () {
                try {
                    // const user = await UserModel.findOne({ username }).populate('activeDiet').exec();
                    const user = yield user_model_1.UserModel.findOne({ username }).exec();
                    if (!user) {
                        return done(new storage_error_1.StorageError(400, 'User not exists', messages_1.Messages.USER_WRONG_CREDENTIALS), false);
                    }
                    // if(!user.active){
                    //     const internalMsg = `El usuario [${username}] no esta activo`;
                    //     return done(new StorageError(Keys.USER_NOT_ACTIVE,internalMsg),false);
                    // }
                    if (!(yield user.validatePassword(password))) {
                        return done(new storage_error_1.StorageError(400, 'User bad credentials', messages_1.Messages.USER_WRONG_CREDENTIALS), false);
                    }
                    done(null, user);
                }
                catch (err) {
                    new storage_error_1.StorageError(500, "Unexpected error", messages_1.Messages.DEFAULT_ERROR);
                }
            });
        }());
    }));
}
exports.localStrategy = localStrategy;
;
//# sourceMappingURL=local.strategy.js.map