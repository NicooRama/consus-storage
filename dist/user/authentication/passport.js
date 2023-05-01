"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.configPassport = void 0;
const passport_1 = __importDefault(require("passport"));
const local_strategy_1 = require("./local.strategy");
local_strategy_1.localStrategy();
function configPassport(app) {
    //No esta funcionando bien en login
    // Stores user in session
    passport_1.default.serializeUser((user, done) => {
        const userSession = {
            _id: user._id,
            username: user.username,
        };
        done(null, userSession);
    });
    // Retrieves user from session
    passport_1.default.deserializeUser((user, done) => {
        done(null, user);
    });
    app.use(passport_1.default.initialize());
    app.use(passport_1.default.session());
}
exports.configPassport = configPassport;
;
//# sourceMappingURL=passport.js.map