import userModel from "./userModel";

const userProfileController = async (req, res, next) => {
  try {
    const userId = req.params.userId;
    const user = await userModel.findOne({ userId });
    res.status(200).json(user);
  } catch (error) {
    return next(createHttpError(500, "error in user profile api"));
  }
};

export { userProfileController };
