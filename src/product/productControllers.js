import createHttpError from "http-errors";
import productModel from "./productModel.js";

// const getAllProducts = async (req, res, next) => {
//   try {
//     const products = await productModel.find();
//     res.json(products);
//   } catch (err) {
//     return next(createHttpError(500, "error while getting products"));
//   }
// };

//add product (admin only)
// const addProduct = async (req, res, next) => {
// console.log("Request user:", req.user);
// if (req.user.role !== "admin") {
//   console.log(req.user.role);
//   return next(createHttpError(403, "Access denied"));
// }
//   const { name, stock, description } = req.body;
//   const product = new productModel({ name, stock, description });
//   try {
//     await product.save();
//     res.status(201).json(product);
//   } catch (error) {
//     return next(createHttpError(400, "error while adding product"));
//   }
// };

//update product
// const updateProduct = async (req, res, next) => {
// if (req.user.role !== "admin") {
//   return res.status(403).send({ message: "Access denied" });
// }

// try {
//   const productId = req.params.id;
//   const updates = req.body;

//   // Fetch the existing product from the database
//   const existingProduct = await productModel.findById(productId);
//   if (!existingProduct) {
//     return next(createHttpError(404, "product not found"));
//   }

// Merge existing product data with the new updates
//     const updatedProductData = {
//       name: updates.name || existingProduct.name,
//       description: updates.description || existingProduct.description,
//       quantity: updates.quantity || existingProduct.quantity,
//     };

//     const product = await productModel.findByIdAndUpdate(
//       productId,
//       updatedProductData,
//       { new: true, runValidators: true }
//     );
//     res.status(200).json(product);
//   } catch (error) {
//     return next(createHttpError(400, "error while updating product"));
//   }
// };

//delete product
// const deleteProduct = async (req, res, next) => {
// if (req.user.role !== "admin") {
//   return res.status(403).send({ message: "Access denied" });
// }
//   try {
//     await productModel.findByIdAndDelete(req.params.id);
//     res.status(204).json({
//       success: true,
//       message: "successfully deleted",
//     });
//   } catch (error) {
//     return next(createHttpError(500, "error while deleting product"));
//   }
// };

//new api
const getAllProducts = async (req, res, next) => {
  try {
    const products = await productModel.find();
    res.json(products);
  } catch (err) {
    return next(createHttpError(500, "Error while getting products"));
  }
};

const addProduct = async (req, res, next) => {
  const { name, stock, description } = req.body;
  const product = new productModel({ name, stock, description });
  try {
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    return next(createHttpError(400, "Error while adding product"));
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const productId = req.params.id;
    const updates = req.body;

    const existingProduct = await productModel.findById(productId);
    if (!existingProduct) {
      return next(createHttpError(404, "Product not found"));
    }

    const updatedProductData = {
      name: updates.name || existingProduct.name,
      stock: updates.stock || existingProduct.stock,
      description: updates.description || existingProduct.description,
    };

    const product = await productModel.findByIdAndUpdate(
      productId,
      updatedProductData,
      { new: true, runValidators: true }
    );
    res.status(200).json(product);
  } catch (error) {
    return next(createHttpError(400, "Error while updating product"));
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    await productModel.findByIdAndDelete(req.params.id);
    res.status(204).json({
      success: true,
      message: "Successfully deleted",
    });
  } catch (error) {
    return next(createHttpError(500, "Error while deleting product"));
  }
};

export { getAllProducts, addProduct, updateProduct, deleteProduct };
