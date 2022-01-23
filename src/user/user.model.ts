import {Document, model, Schema} from 'mongoose';
import {User} from "./user.interface";
import * as bcrypt from "bcrypt";
const SALT_WORK_FACTOR = 11;

export const UserSchema: Schema = new Schema(
    {
        username: String,
        password: String,
    }, {timestamps: true}
);

UserSchema.pre('save', async function save(next) {
    const that: User & Document = this as User & Document;
    if (!that.isModified('password')) {
        return next();
    }
    if (that.isModified('username')) {
        that.username = that.username.toLowerCase();
    }
    try {
        const salt = await bcrypt.genSalt(SALT_WORK_FACTOR);
        that.password = await bcrypt.hash(that.password, salt);
        return next();
    } catch (err) {
        return next(err);
    }
});

// UserSchema.pre('updateOne', async function () {
//     console.log('query criteria', this.getQuery());// { _id: 5bc8d61f28c8fc16a7ce9338 }
//     console.log(this._update);// { '$set': { name: 'I was updated!' } }
//     console.log(this._conditions);
// });

UserSchema.methods.validatePassword = async function validatePassword(data: string) {
    return bcrypt.compare(data, (this as User & Document).password);
};

export const UserModel = model<User & Document>('User', UserSchema, 'users');