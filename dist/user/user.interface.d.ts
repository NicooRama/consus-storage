export interface User {
    username: String;
    password: String;
    validatePassword: (data: string) => boolean;
}
