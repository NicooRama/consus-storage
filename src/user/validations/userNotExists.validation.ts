import {StorageError} from "../../core/alimentary.error";
import {Messages} from "../../core/messages";
import {UserModel} from "../user.model";

const userExists = async (username) => {
    const query: any = {
        username: {$regex: username,$options:'i'}
    };
    return (await UserModel.countDocuments(query)) >0;
};

export const userNotExists = async (req, res, next) => {
    const {username} = req.body;
    if(await userExists(username)) {
        return next(new StorageError(400, 'User already exists', Messages.USER_EXISTS))
    }
}