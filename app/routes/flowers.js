const express = require("express");
const router = express.Router();
const FlowerController = require("../controller/flowerController");
const authCheck = require("../middleware/authMiddleware");
const roleCheck = require("../middleware/roleCheck");
const upload = require("../middleware/upload");

router.post(
  "/flowers/create",
  authCheck,
  roleCheck("admin"),
  upload.single("flowerImage"),
  FlowerController.createFlower,
);

router.get("/flowers", FlowerController.getFlowers);

router.get("/flowers/:id", FlowerController.getFlowerById);

router.put(
  "/flowers/:id",
  authCheck,
  roleCheck("admin"),
  upload.single("flowerImage"),
  FlowerController.updateFlower,
);

router.delete(
  "/flowers/:id",
  authCheck,
  roleCheck("admin"),
  FlowerController.deleteFlower,
);

module.exports = router;
