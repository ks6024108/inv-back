import createHttpError from "http-errors";
import userModel from "../user/userModel.js";
import { config } from "../config/config.js";

//register api
const registerController = async (req, res) => {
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
      !confirmPassword
    ) {
      return next(createHttpError(500, "please provide all fields"));
    }
    //check user
    const existing = await userModel.findOne({ mailId });
    if (existing) {
      return next(createHttpError(500, "email already exists please login"));
    }

    if (password != confirmPassword) {
      return next(
        createHttpError(400, "password and confirm password not match")
      );
    }
    //hashing password
    var salt = bcrypt.genSaltSync(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await userModel.create({
      name,
      userId,
      designation,
      department,
      contactNumber,
      extensionNumber,
      mailId,
      password: hashedPassword,
    });
  } catch (error) {
    return next(createHttpError(500, "error in register api"));
  }
};

//login api
const loginController = async (req, res) => {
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
    const token = JWT.sign({ id: user._id }, config.jwtsecret, {
      expiresIn: "2d",
    });

    user.password = undefined;
    res.status(200).send({
      success: true,
      message: "login successfully",
      token,
      user,
    });
  } catch (error) {
    return next(createHttpError(500, "error in login api"));
  }
};
export { registerController, loginController };
