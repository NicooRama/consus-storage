export declare class StorageError extends Error {
    status: number;
    friendlyMessage: string;
    constructor(status: number, message: string, friendlyMessage: string);
}
