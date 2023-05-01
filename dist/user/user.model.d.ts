import { Document, Schema } from 'mongoose';
import { User } from "./user.interface";
export declare const UserSchema: Schema;
export declare const UserModel: import("mongoose").Model<User & Document<any, any, any>, {}, {}>;
