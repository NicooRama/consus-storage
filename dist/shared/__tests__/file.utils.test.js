"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const file_utils_1 = require("../file.utils");
describe('file.utils', () => {
    describe('normalizePath', () => {
        it('returns "" because path is not defined', () => {
            expect(file_utils_1.normalizePath()).toBe("");
        });
        it('returns "foo/bar" because path have an extra "/"', () => {
            expect(file_utils_1.normalizePath("foo/bar/")).toBe("foo/bar");
        });
        it('returns same path because the path dosen\'t have errors', () => {
            expect(file_utils_1.normalizePath("foo/bar")).toBe("foo/bar");
        });
    });
});
//# sourceMappingURL=file.utils.test.js.map