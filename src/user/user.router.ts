import {Router} from 'express';
import {authenticate, signIn, signOut, signUp} from "./user.controller";

export const userRouter = Router();

//si funciona, cambiar a la forma linda
userRouter.post("/", [], signUp);
userRouter.post("/authentication", [authenticate], signIn);
userRouter.get("/authentication", [], signOut);

