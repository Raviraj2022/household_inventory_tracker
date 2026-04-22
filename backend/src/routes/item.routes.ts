// routes/itemRoutes.js
import express from "express";


import { protect } from "../middleware/auth.middleware";
import { createItem, deleteItem, getItems, updateItem } from "../controllers/item.controller";

const router = express.Router();

router.post("/", protect, createItem);
router.get("/", protect, getItems);
router.put("/:id", protect, updateItem);
router.delete("/:id", protect, deleteItem);

export default router;