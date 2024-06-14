import createHttpError from "http-errors";
import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    userId: { type: String, required: true, unique: true },
    designation: { type: String, required: true },
    department: { type: String, required: true },
    contactNumber: { type: String, required: true },
    extensionNumber: { type: String, required: true },
    mailId: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    confirmPassword: { type: String, required: true },
  },
  { timestamps: true }
);

// userSchema.pre("save", async function (next) {
//   if (!this.isModified("password")) return next();
//   try {
//     const hashedPassword = await bcrypt.hash(this.password, 10);
//     this.password = hashedPassword;
//     this.confirmPassword = undefined; // Remove confirmPassword before saving to the database
//     next();
//   } catch (err) {
//     return next(createHttpError(500, "error while creating user data"));
//   }
// });

export default mongoose.model("User", userSchema);
