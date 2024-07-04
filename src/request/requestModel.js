import mongoose from "mongoose";

const requestSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      ref: "User",
      required: true,
    },
    requestName: {
      type: String,
      required: true,
      unique:true
    },
    products: [
      {
        name: {
          type: String,
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
        },
      },
    ],
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Delivered", "Returned"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Request", requestSchema);

// const requestSchema = new Schema({
//   products: [
//     {
//       product: { type: Schema.Types.ObjectId, ref: "Product" },
//       quantity: Number,
//     },
//   ],
//   user: { type: Schema.Types.ObjectId, ref: "User" },
//   status: {
//     type: String,
//     enum: ["pending", "approved", "rejected"],
//     default: "pending",
//   },
// });
