"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
const dotenv_1 = require("dotenv");
dotenv_1.config();
exports.config = {
    port: process.env.PORT,
    apiKey: process.env.API_KEY,
    logsPath: process.env.LOGS_PATH,
    tokenPath: process.env.TOKEN_PATH,
    credentialsPath: process.env.CREDENTIALS_PATH,
    rootFolderName: process.env.ROOT_FOLDER_NAME,
    imgBBApiKey: process.env.IMG_BB_API_KEY,
    imgUrAccessToken: process.env.IMG_UR_ACCESS_TOKEN,
    mongoUri: process.env.MONGO_URI
};
//# sourceMappingURL=config.js.map