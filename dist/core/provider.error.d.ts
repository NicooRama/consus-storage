export declare class ProviderError extends Error {
    encapsulatedError: Error;
    provider: string;
    constructor(provider: string, encapsulatedError: Error);
}
