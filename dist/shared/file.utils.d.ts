/// <reference types="node" />
import fs from "fs";
export declare const writeBufferToFile: (name: any, buffer: any) => Promise<void>;
export declare const readFileToStream: (name: any) => fs.ReadStream;
export declare const readFile: (name: any) => Buffer;
export declare const normalizePath: (path?: string) => string;
export declare const splitInParts: (path: string) => string[];
export declare const normalizeAndSplitInParts: (path?: string) => string[];
