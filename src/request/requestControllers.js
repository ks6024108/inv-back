import productModel from "../product/productModel.js";
import requestModel from "../request/requestModel.js";

//api request
const createRequest = async (req, res, next) => {
  const { userId, products, requestName, requestDescription } = req.body;

  try {
    if (!userId) {
      return res.status(400).json({ error: "userId required" });
    }
    // Validate products data
    // if (!Array.isArray(products) || products.length === 0) {
    //   return res
    //     .status(400)
    //     .json({ error: "Products array must be provided and non-empty" });
    // }

    // Check if all requested products exist
    const productNames = products.map((product) => product.name);
    const existingProducts = await productModel.find({
      name: { $in: productNames },
    });

    if (existingProducts.length !== productNames.length) {
      return res
        .status(400)
        .json({ error: "One or more products do not exist" });
    }
    // Construct request object
    const newRequest = new requestModel({
      userId,
      requestName, // Assuming userId is stored in req.user from authMiddleware
      products,
      status: "Pending", // Default status
      requestDescription,
    });

    // console.log("newRequest:", newRequest);
    // Save request to database
    await newRequest.save();

    res
      .status(201)
      .json({ message: "Request created successfully", request: newRequest });
  } catch (error) {
    console.error("Error creating request:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

//update request status (only admin)
const updateRequestStatus = async (req, res, next) => {
  const { requestName } = req.params;
  const { status } = req.body;

  const request = await requestModel.findOne({ requestName });
  // console.log(request);
  // Valid statuses
  const validStatuses = ["Pending", "Confirmed", "Delivered", "Returned"];

  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: "Invalid status" });
  }

  try {
    const requests = await requestModel.findOneAndUpdate(
      { requestName },
      { $set: { status, updatedAt: Date.now() } },
      { new: true }
    );

    if (!requests) {
      return res.status(404).json({ error: "Request not found" });
    }

    // console.log(request.user.name);
    //decrease stock
    if (request.status === "Confirmed") {
      for (const product of request.products) {
        const existingProduct = await productModel.findOne({
          name: product.name,
        });

        if (!existingProduct) {
          return res
            .status(404)
            .json({ error: `product ${product.name} not found` });
        }
        existingProduct.stock -= product.quantity;
        await existingProduct.save();
      }
      // res.status(200).json({ message });
    }
    res.json({ message: `stock updated` });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

//get request by status
const getRequestByStatus = async (req, res, next) => {
  const { status } = req.params;

  // Valid statuses
  const validStatuses = ["Pending", "Confirmed", "Delivered", "Returned"];

  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: "Invalid status" });
  }

  try {
    const requests = await requestModel.find({ status });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

//get user requests
const getUserRequests = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const requests = await requestModel.find({ userId }).populate("products");
    // console.log(products.product);
    res.json(requests);
  } catch (error) {
    return next(createHttpError(500, "error while getting requests"));
  }
};

//return request
// const returnRequest = async (req, res, next) => {

//   try {
//     const { requestId } = req.body;
//     const request = await requestModel.findById(requestId);
//     if (!request) {
//       return next(createHttpError(404, "Request not found"));
//     }

//     if (request.status !== "Delivered") {
//       return next(
//         createHttpError(400, "Only delivered products can be return")
//       );
//     }

//     //add requested amount of stocks to product
//     for (let item of request.products) {
//       await productModel.findByIdAndUpdate(item.product, {
//         $inc: { stock: item.quantity },
//       });
//     }

//     request.status = "Returned";
//     await request.save();
//     res.json({ message: "products returned successfully", request });
//   } catch (error) {
//     return next(
//       createHttpError(
//         500,
//         "error while returning requests or to submit products to admin"
//       )
//     );
//   }
// };

//api for return request
// const returnRequest = async (req, res, next) => {
//   const { requestName, userId } = req.params;

//   // console.log(requestName, userId);
//   try {
//     // Find the request
//     const request = await requestModel.findOne({ requestName, userId });
//     console.log(request);
//     if (!request) {
//       return res.status(404).json({ error: "Request not found" });
//     }
//     // if (request.status !== "Delivered") {
//     //   return res
//     //     .status(401)
//     //     .json({ error: "Only Delivered produts can be Returned" });
//     // }

//     // Update the status to 'returned'
//     request.status = "Returned";
//     await request.save();

//     // Update the stock of the products
//     const updatePromises = request.products.map(async (product) => {
//       const productInDb = await productModel.findOne({ name: product.name });
//       if (productInDb) {
//         productInDb.stock += product.quantity;
//         await productInDb.save();
//       }
//     });

//     await Promise.all(updatePromises);

//     res.json({ message: "Request returned and stock updated successfully" });
//   } catch (error) {
//     res.status(500).json({ error: "Server error" });
//   }
// };

const returnRequest = async (req, res, next) => {
  const { requestName, userId } = req.params;

  try {
    // Find the request
    const request = await requestModel.findOne({ requestName, userId });
    if (!request) {
      return res.status(404).json({ error: "Request not found" });
    }
    console.log(request);
    // Check if the request is already returned
    if (request.status === "Returned") {
      return res.status(400).json({ error: "Request is already returned" });
    }

    // Update the status to 'returned'
    request.status = "Returned";
    await request.save();

    // Update the stock of the products
    const updatePromises = request.products.map(async (product) => {
      const productInDb = await productModel.findOne({ name: product.name });
      if (productInDb) {
        productInDb.stock += product.quantity;
        await productInDb.save();
      }
    });

    await Promise.all(updatePromises);

    console.log("stock updated our present ");
    res.json({ message: "Request returned and stock updated successfully" });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};
export {
  createRequest,
  updateRequestStatus,
  getRequestByStatus,
  getUserRequests,
  returnRequest,
};
