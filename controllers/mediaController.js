import Flow from "../domain/flow.js";
import paymentService from "../services/paymentService.js";

export const verifyWebhook = (req, res) => {
  const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN;
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode && token) {
    if (mode === "subscribe" && token === VERIFY_TOKEN) {
      console.log("WEBHOOK VERIFIED");
      return res.status(200).send(challenge);
    } else {
      return res.sendStatus(403);
    }
  }
  res.sendStatus(400);
};

export const handleMediaUnlock = async (req, res) => {
  try {
    await new Flow(req)
      .extractActors()
      .validateMedia()
      .lockMedia()
      .initiatePayment()
      .send(res);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const handlePaymentCallback = async (req, res) => {
  const { paymentId, success } = req.body;

  try {
    if (success) {
      await paymentService.confirmPayment(paymentId);
      return res.json({ message: "Payment confirmed, content unlocked" });
    }
    res.json({ message: "Payment failed or canceled" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

