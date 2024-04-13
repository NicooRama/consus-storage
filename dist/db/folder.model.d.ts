import { Document, Schema } from 'mongoose';
import { Folder } from './folder.interface';
export declare const FolderSchema: Schema;
export declare const FolderModel: import("mongoose").Model<Folder & Document<any, any, any>, {}, {}>;
