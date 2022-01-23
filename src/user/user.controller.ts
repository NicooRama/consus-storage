import {UserModel} from "./user.model";
import {success} from "@consus/node-core";
import {Messages} from "../core/messages";
import passport from 'passport';

export const signUp = async (req, res, next) => {
    const {username, password} = req.body;
    try{
        await new UserModel({username, password}).save();
    }catch(e) {
        return next(e);
    }
    //activation email
    return res.json(success(Messages.USER_REGISTERED));
}

export const authenticate = passport.authenticate('local', {
    failureRedirect: '/'//No se deberia dar el caso ya que se maneja con exception handler
});

export const signIn = (req, res, next) => {
    const user = {useraname : req.user.username};
    res.json(success('', user));
};

export const signOut = (req,res) => {
    req.logout();
    res.send();
}

