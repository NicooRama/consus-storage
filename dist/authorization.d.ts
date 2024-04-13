declare const fs: any;
declare const readline: any;
declare const google: any;
declare const SCOPES: string[];
declare const TOKEN_PATH = "token.json";
declare const CREDENTIALS_PATH = "credentials.json";
/**
 * Create an OAuth2 client with the given credentials, and then execute the
 * given callback function.
 * @param {Object} credentials The authorization client credentials.
 * @param {function} callback The callback to call with the authorized client.
 */
declare function authorize(): void;
/**
 * Get and store new token after prompting for user authorization, and then
 * execute the given callback with the authorized OAuth2 client.
 * @param {google.auth.OAuth2} oAuth2Client The OAuth2 client to get token for.
 * @param {getEventsCallback} callback The callback for the authorized client.
 */
declare function getAccessToken(oAuth2Client: any, callback: any): void;
/**
 * Lists the names and IDs of up to 10 files.
 * @param {google.auth.OAuth2} auth An authorized OAuth2 client.
 */
declare function listFiles(auth: any): void;
