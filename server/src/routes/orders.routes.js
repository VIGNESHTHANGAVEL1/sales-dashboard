const router = require("express").Router();
const controller = require("../controllers/orders.controller");

router.get("/", controller.listOrders);
router.get("/:id", controller.getOrderDetail);

module.exports = router;