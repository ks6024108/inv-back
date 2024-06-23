import createHttpError from "http-errors";
import userModel from "../user/userModel.js";
import { config } from "../config/config.js";
import bcrypt from "bcrypt";
import JWT from "jsonwebtoken";

//register api
const registerController = async (req, res, next) => {
  try {
    const {
      name,
      userId,
      designation,
      department,
      contactNumber,
      extensionNumber,
      mailId,
      password,
      confirmPassword,
      role,
      adminPassword,
    } = req.body;

    //validation
    if (
      !name ||
      !userId ||
      !designation ||
      !department ||
      !contactNumber ||
      !extensionNumber ||
      !mailId ||
      !password ||
      !confirmPassword ||
      !role
    ) {
      return next(createHttpError(500, "please provide all fields"));
    }

    if (password !== confirmPassword) {
      return next(
        createHttpError(400, "password and confirm password not match")
      );
    }

    //check user
    const existing = await userModel.findOne({ mailId });
    if (existing) {
      return next(createHttpError(500, "email already exists please login"));
    }

    //hashing password
    var salt = bcrypt.genSaltSync(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Check if trying to register as an admin
    if (role === "admin") {
      // Check if the provided admin password matches the stored one
      if (adminPassword !== config.adminpassword) {
        return res.status(403).send({ message: "Invalid admin password" });
      }
    }

    const user = await userModel.create({
      name,
      userId,
      designation,
      department,
      contactNumber,
      extensionNumber,
      mailId,
      password: hashedPassword,
      confirmPassword: hashedPassword,
      role,
    });

    res.status(201).send({
      success: true,
      message: "successfully registered",
      user,
    });
  } catch (error) {
    console.log(error);
    return next(createHttpError(500, "error in register api"));
  }
};

//login api
const loginController = async (req, res, next) => {
  try {
    const { userId, password } = req.body;

    //validation
    if (!userId || !password) {
      return next(createHttpError(500, "please provide userId or Password"));
    }

    //check user
    const user = await userModel.findOne({ userId });
    if (!user) {
      return next(createHttpError(404, "user not found"));
    }

    //check user password |compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return next(createHttpError(500, "invalid credentials"));
    }

    //token
    const token = JWT.sign(
      { id: user._id, role: user.role },
      config.jwtsecret,
      {
        expiresIn: "2d",
      }
    );

    // Set token in cookie
    res.cookie("token", token, {
      httpOnly: true, // Helps to mitigate XSS attacks
      secure: true, // Use true if using HTTPS
      sameSite: "Strict", // Helps to mitigate CSRF attacks
    });
    user.password = undefined;
    user.confirmPassword = undefined;

    res.status(200).send({
      success: true,
      message: "login successfully",
      token,
      user,
    });
  } catch (error) {
    console.log(error);
    return next(createHttpError(500, "error in login api"));
  }
};
export { registerController, loginController };
