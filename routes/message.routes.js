import express from "express";
import { createMessage } from "../controllers/message.controller.js";

const router = express.Router();
router.get("/health", (req, res) => {
res.json({ status: "API is running" });
});


router.post("/", createMessage);

export default router;
