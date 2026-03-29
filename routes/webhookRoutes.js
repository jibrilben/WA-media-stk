import express from "express";
import { verifyWebhook, handleMediaUnlock, handlePaymentCallback } from "../controllers/mediaController.js";

const router = express.Router();

router.get("/", verifyWebhook);
router.post("/", handleMediaUnlock);
router.post("/payment-callback", handlePaymentCallback);

export default router;

