"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRouter = void 0;
const express_1 = require("express");
const user_controller_1 = require("./user.controller");
exports.userRouter = express_1.Router();
//si funciona, cambiar a la forma linda
exports.userRouter.post("/", [], user_controller_1.signUp);
exports.userRouter.post("/authentication", [user_controller_1.authenticate], user_controller_1.signIn);
exports.userRouter.get("/authentication", [], user_controller_1.signOut);
//# sourceMappingURL=user.router.js.map