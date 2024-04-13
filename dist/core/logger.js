"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = void 0;
const node_core_1 = require("@consus/node-core");
const config_1 = require("./config");
exports.logger = new node_core_1.ApiLogger(config_1.config.logsPath);
//# sourceMappingURL=logger.js.map