import createHttpError from "http-errors";
import userModel from "../user/userModel.js";

const getAdmins = async (req, res, next) => {
  try {
    // const admins = await userModel.findAll({ where: { role: "admin" } });
    const admins = await userModel.find({ role: "admin" });
    res.json(admins);
  } catch (error) {
    return next(createHttpError(500, "something went wrong"));
  }
};

const getUsers = async (req, res, next) => {
  try {
    // const users = await userModel.findAll({ where: { role: "user" } });
    const users = await userModel.find({ role: "user" });

    res.json(users);
  } catch (error) {
    return next(createHttpError(500, "something went wrong"));
  }
};

export { getAdmins, getUsers };
