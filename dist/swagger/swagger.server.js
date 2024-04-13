"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.servers = void 0;
exports.servers = [
    {
        url: 'http://localhost:{port}',
        description: 'The Local API server',
        variables: {
            port: {
                default: '8050'
            }
        }
    },
    {
        url: 'http://nicolasrama.com:{port}',
        description: 'The Production API server',
        variables: {
            port: {
                default: '8050'
            }
        }
    }
];
//# sourceMappingURL=swagger.server.js.map