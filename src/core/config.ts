import {config as dotEnvConfig} from "dotenv";

dotEnvConfig();

export const config = {
    port: process.env.PORT,
    apiKey: process.env.API_KEY,
    logsPath: process.env.LOGS_PATH,
    tokenPath: process.env.TOKEN_PATH,
    credentialsPath: process.env.CREDENTIALS_PATH,
    rootFolderName: process.env.ROOT_FOLDER_NAME
};
