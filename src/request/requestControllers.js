import createHttpError from "http-errors";
import productModel from "../product/productModel";

const createRequest = async (req, res, next) => {
  try {
    const { products } = req.body;
    const user = req.user._id;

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
    const request = new Request({ user, products });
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
    return next(
      createHttpError(500, "error while sending request of products")
    );
  }
};

//update request status (only admin)
const updateRequestStatus = async (req, res, next) => {
  // console.log(req.user.role)
  if (req.user.role !== "admin") {
    return res.status(403).send({ message: "Access denied" });
  }

  try {
    const { requestId, status } = req.body;
    const request = await Request.findById(requestId);

    if (!request) {
      return next(createHttpError(404, "Request not found"));
    }
    if (status === "Cancelled" && request.status !== "Cancelled") {
      //update stock back to original
      for (let item of request.products) {
        await productModel.findByIdAndUpdate(item.product, {
          $inc: { stock: item.quantity },
        });
      }
    }

    request.status = status;
    await request.save();
    res
      .status(200)
      .json({ message: "Request status updated successfully", request });
  } catch (error) {
    return next(createHttpError(500, "error while request  status updation"));
  }
};

//get request by status
const getRequestByStatus = async (req, res, next) => {
  try {
    const { status } = req.query;
    const requests = await Request.find({ status })
      .populate("user")
      .populate("products.product");
    res.json(requests);
  } catch (error) {
    return next(createHttpError(500, "error while tracking request by status"));
  }
};

//get user requests
const getUserRequests = async (req, res, next) => {
  try {
    const requests = await Request.find({ user: req.user.id }).populate(
      "products.product"
    );
    res.json(requests);
  } catch (error) {
    return next(createHttpError(500, "error while getting requests"));
  }
};

//get admin dashboard status
const getAdminDashboardStatus = async (req, res, next) => {
  try {
    const pendingCount = await Request.countDocuments({ status: "Pending" });
    const confirmCount = await Request.countDocuments({ status: "Confirmed" });
    const deliverCount = await Request.countDocuments({ status: "Delivered" });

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
  try {
    const { requestId } = req.body;
    // const request = await Request.findByIdAndUpdate(requestId, { status: 'Returned' }, {
    //   new:
    //     true
    //   })
    const request = await Request.findById(requestId);
    if (!request) {
      return next(createHttpError(404, "Request not found"));
    }

    //add requested amount of stocks to product
    for (let item of request.products) {
      await Product.findByIdAndUpdate(item.product, {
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
