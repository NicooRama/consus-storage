"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
const dotenv_1 = require("dotenv");
dotenv_1.config();
exports.config = {
    port: process.env.PORT,
    apiKey: process.env.API_KEY,
    logsPath: process.env.LOGS_PATH,
};
//# sourceMappingURL=config.js.map