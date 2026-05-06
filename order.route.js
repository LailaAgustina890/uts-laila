import express from "express"
import {
    createOrder,
    getOrder,
    updateOrder,
    deleteOrder
} from "../controller/order.controller.js"

const router = express.Router()

router.post("/", createOrder)
router.get("/", getOrder)
router.put("/:id", updateOrder)
router.delete("/:id", deleteOrder)

export default router