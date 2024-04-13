"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isSame = void 0;
exports.isSame = (array1, array2, compareFn) => {
    if (!array1 || !array2)
        return false;
    if (array1.length !== array2.length)
        return false;
    if (!compareFn) {
        compareFn = (element1, element2) => element1 === element2;
    }
    for (let i = 0; i < array1.length; i++) {
        if (!compareFn(array1[i], array2[i])) {
            return false;
        }
    }
    return true;
};
//# sourceMappingURL=array.utils.js.map