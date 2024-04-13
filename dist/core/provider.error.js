"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProviderError = void 0;
class ProviderError extends Error {
    constructor(provider, encapsulatedError) {
        super(encapsulatedError.message);
        this.name = this.constructor.name;
        Error.captureStackTrace(this, this.constructor);
        this.provider = provider;
        this.encapsulatedError = encapsulatedError;
    }
}
exports.ProviderError = ProviderError;
//# sourceMappingURL=provider.error.js.map