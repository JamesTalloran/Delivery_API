const express = require("express")
const router = express.Router()
const controller = require("../controllers/ordercontroller")

router.get("/orders", controller.getOrders)
router.get("/orders/stats", controller.getOrdersStats)
router.get("/orders/:id", controller.getOrdersById)
router.post("/orders", controller.createOrder)
router.put("/orders/:id", controller.updateOrder)
router.delete("/orders/:id", controller.deleteOrder)

module.exports = router