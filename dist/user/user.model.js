"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    Object.defineProperty(o, k2, { enumerable: true, get: function() { return m[k]; } });
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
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
exports.UserModel = exports.UserSchema = void 0;
const mongoose_1 = require("mongoose");
const bcrypt = __importStar(require("bcrypt"));
const SALT_WORK_FACTOR = 11;
exports.UserSchema = new mongoose_1.Schema({
    username: String,
    password: String,
}, { timestamps: true });
exports.UserSchema.pre('save', function save(next) {
    return __awaiter(this, void 0, void 0, function* () {
        const that = this;
        if (!that.isModified('password')) {
            return next();
        }
        if (that.isModified('username')) {
            that.username = that.username.toLowerCase();
        }
        try {
            const salt = yield bcrypt.genSalt(SALT_WORK_FACTOR);
            that.password = yield bcrypt.hash(that.password, salt);
            return next();
        }
        catch (err) {
            return next(err);
        }
    });
});
// UserSchema.pre('updateOne', async function () {
//     console.log('query criteria', this.getQuery());// { _id: 5bc8d61f28c8fc16a7ce9338 }
//     console.log(this._update);// { '$set': { name: 'I was updated!' } }
//     console.log(this._conditions);
// });
exports.UserSchema.methods.validatePassword = function validatePassword(data) {
    return __awaiter(this, void 0, void 0, function* () {
        return bcrypt.compare(data, this.password);
    });
};
exports.UserModel = mongoose_1.model('User', exports.UserSchema, 'users');
//# sourceMappingURL=user.model.js.map