import createHttpError from "http-errors";
import userModel from "../user/userModel";

const getAdmins = async (req, res, next) => {
  try {
    const admins = await userModel.findAll({ where: { role: "admin" } });
    res.send(admins);
  } catch (error) {
    return next(createHttpError(500, "something went wrong"));
  }
};


const getUsers = async (req, res, next) => {
  try {
    const admins = await userModel.findAll({ where: { role: "admin" } });
    res.send(admins);
  } catch (error) {
    return next(createHttpError(500, "something went wrong"));
  }
};

export {getAdmins,getUsers}