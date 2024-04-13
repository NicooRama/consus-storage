"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
const dotenv_1 = require("dotenv");
const path_1 = __importDefault(require("path"));
dotenv_1.config();
exports.config = {
    port: process.env.PORT,
    host: process.env.HOST,
    apiKey: process.env.API_KEY,
    logsPath: process.env.LOGS_PATH,
    tokenPath: process.env.TOKEN_PATH,
    credentialsPath: process.env.CREDENTIALS_PATH,
    rootFolderName: process.env.ROOT_FOLDER_NAME,
    imgBBApiKey: process.env.IMG_BB_API_KEY,
    imgUrAccessToken: process.env.IMG_UR_ACCESS_TOKEN,
    mongoUri: process.env.MONGO_URI,
    sirvClientId: process.env.SIRV_CLIENT_ID,
    sirvClientSecret: process.env.SIRV_CLIENT_SECRET,
    rootPath: path_1.default.join(__dirname, '../../public'),
};
//# sourceMappingURL=config.js.map