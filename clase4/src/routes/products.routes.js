import express from "express";

const router = express.Router();

import * as productController from "../controllers/products.controller.js";

router.get("/", productController.getAll);
router.get("/:id", productController.getOne);
router.post("/", productController.store);
router.patch("/:id", productController.update);
router.delete("/:id", productController.remove);

export default router;