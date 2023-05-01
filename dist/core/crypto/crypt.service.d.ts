export declare const cryptPassword: (password: string) => Promise<string>;
export declare const comparePassword: (plainPass: string, hashword: string) => Promise<boolean>;
