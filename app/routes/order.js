const express = require("express");
const router = express.Router();
const authCheck = require("../middleware/authMiddleware");
const roleCheck = require("../middleware/roleCheck");
const orderController = require("../controller/orderController");

// GET ALL ORDERS (Admin)
router.get(
  "/orders",
  authCheck,
  roleCheck("admin"),
  orderController.getOrders
);

// GET SINGLE ORDER
router.get(
  "/orders/:id",
  authCheck,
  orderController.getOrder
);

// CREATE ORDER
router.post(
  "/orders",
  authCheck,
  roleCheck("user", "admin"),
  orderController.createOrder
);

// UPDATE ORDER
router.put(
  "/orders/:id",
  authCheck,
  roleCheck("admin"),
  orderController.updateOrder
);

// DELETE ORDER
router.delete(
  "/orders/:id",
  authCheck,
  roleCheck("admin"),
  orderController.deleteOrder
);

module.exports = router;