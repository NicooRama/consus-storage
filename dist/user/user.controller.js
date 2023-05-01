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
exports.signOut = exports.signIn = exports.authenticate = exports.signUp = void 0;
const user_model_1 = require("./user.model");
const node_core_1 = require("@consus/node-core");
const messages_1 = require("../core/messages");
const passport_1 = __importDefault(require("passport"));
exports.signUp = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const { username, password } = req.body;
    try {
        yield new user_model_1.UserModel({ username, password }).save();
    }
    catch (e) {
        return next(e);
    }
    //activation email
    return res.json(node_core_1.success(messages_1.Messages.USER_REGISTERED));
});
exports.authenticate = passport_1.default.authenticate('local', {
    failureRedirect: '/' //No se deberia dar el caso ya que se maneja con exception handler
});
exports.signIn = (req, res, next) => {
    const user = { useraname: req.user.username };
    res.json(node_core_1.success('', user));
};
exports.signOut = (req, res) => {
    req.logout();
    res.send();
};
//# sourceMappingURL=user.controller.js.map