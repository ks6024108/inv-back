import createHttpError from "http-errors";
import productModel from "../product/productModel.js";
import requestModel from "../request/requestModel.js";
import sendEmail from "../utils/sendEmail.js";
// import crypto from 'crypto'

const createRequest = async (req, res, next) => {
  try {
    const { products } = req.body;
    const user = req.user.id;
    //iterate all requested products
    for (let item of products) {
      const product = await productModel.findById(item.product);
      if (product.stock < item.quantity) {
        return next(
          createHttpError(400, `not enough stock for product ${product.name}`)
        );
      }
    }

    //requst for products
    const request = new requestModel({ user, products });
    await request.save();

    //update stock(means reduce amount of products update)
    for (let item of products) {
      await productModel.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity },
      });
    }

    //response
    res.status(201).json({ message: "Request Created Successfully", request });
  } catch (error) {
    console.log(error);
    return next(
      createHttpError(500, "error while sending request of products")
    );
  }
};

//update request status (only admin)
const updateRequestStatus = async (req, res, next) => {
  // console.log(req.user.role)
  // if (req.user.role !== "admin") {
  //   return res.status(403).send({ message: "Access denied" });
  // }

  try {
    const { requestId, status } = req.body;
    const request = await requestModel.findById(requestId);

    if (!request) {
      return next(createHttpError(404, "Request not found"));
    }
    if (status === "Returned" && request.status !== "Returned") {
      //update stock back to original
      for (let item of request.products) {
        await productModel.findByIdAndUpdate(item.product, {
          $inc: { stock: item.quantity },
        });
      }
    }

    request.status = status;
    await request.save();

    //send email notification if the status is confirmed
    if (status === "Confirmed") {
      const message = `Hello ${request.user.name} ,\n\nYour request has been Confirmed.\n\nBest Regards,\nMitrc`;
      await sendEmail(request.user.mailId, "Request Confirmation", request);
    }
    res
      .status(200)
      .json({ message: "Request status updated successfully", request });
  } catch (error) {
    return next(createHttpError(500, "error while request  status updation"));
  }
};

//get request by status
const getRequestByStatus = async (req, res, next) => {
  // if (req.user.role !== "admin") {
  //   return res.status(403).send({ message: "Access denied" });
  // }

  try {
    const { status } = req.query;
    const requests = await requestModel
      .find({ status })
      .populate("user", "name mailId")
      .populate("products.product", "name");
    res.json(requests);
  } catch (error) {
    return next(createHttpError(500, "error while tracking request by status"));
  }
};

//get user requests
const getUserRequests = async (req, res, next) => {
  // if (req.user.role !== "admin") {
  //   return res.status(403).send({ message: "Access denied" });
  // }

  try {
    const requests = await requestModel
      .find({ user: req.user.id })
      .populate("products.product");
    // console.log(products.product);
    res.json(requests);
  } catch (error) {
    return next(createHttpError(500, "error while getting requests"));
  }
};

//get admin dashboard status
const getAdminDashboardStatus = async (req, res, next) => {
  // if (req.user.role !== "admin") {
  //   return res.status(403).send({ message: "Access denied" });
  // }
  try {
    const pendingCount = await requestModel.countDocuments({
      status: "Pending",
    });
    const confirmCount = await requestModel.countDocuments({
      status: "Confirmed",
    });
    const deliverCount = await requestModel.countDocuments({
      status: "Delivered",
    });

    res.json({
      message: "count of documents",
      pendingCount,
      confirmCount,
      deliverCount,
    });
  } catch (error) {
    return next(
      createHttpError(500, "error while getting info related to requests")
    );
  }
};

//return request
const returnRequest = async (req, res, next) => {
  // if (req.user.role !== "admin") {
  //   return res.status(403).send({ message: "Access denied" });
  // }

  try {
    const { requestId } = req.body;
    const request = await requestModel.findById(requestId);
    if (!request) {
      return next(createHttpError(404, "Request not found"));
    }

    if (request.status !== "Delivered") {
      return next(
        createHttpError(400, "Only delivered products can be return")
      );
    }

    //add requested amount of stocks to product
    for (let item of request.products) {
      await productModel.findByIdAndUpdate(item.product, {
        $inc: { stock: item.quantity },
      });
    }

    request.status = "Returned";
    await request.save();
    res.json({ message: "products returned successfully", request });
  } catch (error) {
    return next(
      createHttpError(
        500,
        "error while returning requests or to submit products to admin"
      )
    );
  }
};
export {
  createRequest,
  updateRequestStatus,
  getRequestByStatus,
  getUserRequests,
  getAdminDashboardStatus,
  returnRequest,
};
