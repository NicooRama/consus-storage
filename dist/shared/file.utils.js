"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.normalizeAndSplitInParts = exports.splitInParts = exports.normalizePath = exports.readFile = exports.readFileToStream = exports.writeBufferToFile = void 0;
const fs_1 = __importDefault(require("fs"));
exports.writeBufferToFile = (name, buffer) => {
    return new Promise((resolve, reject) => {
        fs_1.default.writeFile(tempPath(name), buffer, "binary", function (err) {
            if (err) {
                reject(err);
                return;
            }
            resolve();
        });
    });
};
exports.readFileToStream = (name) => {
    return fs_1.default.createReadStream(tempPath(name));
};
exports.readFile = name => {
    return fs_1.default.readFileSync(tempPath(name));
};
const tempPath = (fileName) => {
    return `/tmp/${fileName}`;
};
exports.normalizePath = (path) => {
    if (!path)
        return "";
    return path.split("/").filter((part => !!part)).join('/');
};
exports.splitInParts = (path) => {
    return path.split('/').filter(part => !!part);
};
exports.normalizeAndSplitInParts = (path) => {
    return exports.splitInParts(exports.normalizePath(path));
};
//# sourceMappingURL=file.utils.js.map