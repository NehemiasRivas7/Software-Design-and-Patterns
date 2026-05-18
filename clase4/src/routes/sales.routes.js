import express from "express";

const router = express.Router();

import * as saleController from "../controllers/sales.controller.js";

router.get("/", saleController.getAllToday);
router.get("/:id", saleController.getOne);
router.post("/", saleController.store);

export default router;