import {UserModel} from "../user.model";

import passport from "passport";
import {Strategy} from "passport-local";
import {StorageError} from "../../core/storage.error";
import {Messages} from "../../core/messages";

export function localStrategy() {
    passport.use(new Strategy(
        {
            usernameField: 'username',
            passwordField: 'password'
        }, (username, password, done) => {
            (async function login() {
                try {
                    // const user = await UserModel.findOne({ username }).populate('activeDiet').exec();
                    const user = await UserModel.findOne({ username }).exec();
                    if(!user){
                        return done(new StorageError(400, 'User not exists', Messages.USER_WRONG_CREDENTIALS), false);
                    }
                    // if(!user.active){
                    //     const internalMsg = `El usuario [${username}] no esta activo`;
                    //     return done(new StorageError(Keys.USER_NOT_ACTIVE,internalMsg),false);
                    // }
                    if(!(await user.validatePassword(password))){
                        return done(new StorageError(400, 'User bad credentials', Messages.USER_WRONG_CREDENTIALS), false);
                    }
                    done(null, user);
                } catch (err) {
                    new StorageError(500,"Unexpected error", Messages.DEFAULT_ERROR);
                }
            }());
        }));
};
