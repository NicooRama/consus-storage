import {config as dotEnvConfig} from "dotenv";

dotEnvConfig();

export const config = {
    port: process.env.PORT,
    apiKey: process.env.API_KEY,
    logsPath: process.env.LOGS_PATH,
};
