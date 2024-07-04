// import requestModel from "../request/requestModel.js";
// import userModel from "./userModel.js";

// const userProfileController = async (req, res) => {
//   const { userId } = req.user._id;

//   try {
//     const user = await userModel.findOne({ userId });
//     if (!user) {
//       return res.status(404).json({ error: "User not found" });
//     }

//     const requests = await requestModel.find({ userId });

//     res.json({ user, requests });
//   } catch (error) {
//     res.status(500).json({ error: "Server error" });
//   }
// };

// export { userProfileController };
