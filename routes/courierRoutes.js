const express = require("express")
const router = express.Router()
const controller = require("../controllers/couriercontroller")

router.get("/couriers", controller.getCouriers)
router.get("/couriers/:id", controller.getCouriersById)
router.post("/couriers", controller.createCourier)
router.put("/couriers/:id", controller.updateCourier)
router.delete("/couriers/:id", controller.deleteCourier)

module.exports = router