import JWT from "jsonwebtoken";
import { config } from "../config/config.js";
import createHttpError from "http-errors";
// import userModel from "../user/userModel.js";
// import { Error } from "mongoose";

const Auth = async (req, res, next) => {
  try {
    //get token
    const token = req.headers["authorization"].split(" ")[1];
    JWT.verify(token, config.jwtsecret, (err, decode) => {
      if (err) {
        return next(401, "un-authorize user");
      } else {
        req.user = decode;
        next();
      }
    });

    //code for final
    // if (!token) {
    //   return next(createHttpError(401, "un-authorize user"));
    // }
    // const decoded = JWT.verify(token, config.jwtsecret);
    // const user = await userModel.findById(decoded.id);

    // if (!user) {
    //   throw new Error("User not found");
    // }
    // req.user = user;

    // next();

    //new code
    // const decoded = JWT.verify(token, config.jwtsecret);
    // const user = await userModel.find({ userId: decoded.userId });

    // if (!user) {
    //   throw new Error("un-authorize user");
    // }
    // req.user = user;
    // next();
  } catch (error) {
    return next(createHttpError(500, "please provide auth token"));
  }
};
export default Auth;
