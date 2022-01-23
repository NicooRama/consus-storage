import passport from "passport";
import {localStrategy} from "./local.strategy";

localStrategy();

export function configPassport(app) {
    //No esta funcionando bien en login
    // Stores user in session
    passport.serializeUser((user, done) => {
        const userSession = {
            _id: user._id,
            username: user.username,
        };
        done(null, userSession);
    });

    // Retrieves user from session
    passport.deserializeUser((user, done) => {
        done(null, user);
    });

    app.use(passport.initialize());
    app.use(passport.session());
};