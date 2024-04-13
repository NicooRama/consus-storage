"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FolderModel = exports.FolderSchema = void 0;
const mongoose_1 = require("mongoose");
exports.FolderSchema = new mongoose_1.Schema({
    externalId: String,
    name: String,
    provider: String,
}, { timestamps: true });
exports.FolderModel = mongoose_1.model('Folder', exports.FolderSchema, 'folders');
//# sourceMappingURL=folder.model.js.map