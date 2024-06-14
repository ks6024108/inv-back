import express from "express";
import {
  addProduct,
  deleteProduct,
  getAllProducts,
  updateProduct,
} from "./productControllers.js";
import Auth from "../middlewares/authMiddleware.js";

const router = express.Router();

//get allproducts
router.get("/", getAllProducts);

// add new product(admin only)
router.post("/", Auth, addProduct);

//update product(admin only)
router.put("/:id", Auth, updateProduct);

//delete product(admin only)
router.delete("/:id", Auth, deleteProduct);


export default router;
