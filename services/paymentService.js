import mediaService from "./mediaService.js";

const payments = new Map();

const stkPush = async (viewer, amount, creator, business, media) => {
  const paymentId = "pay_" + Date.now();
  console.log(`STK push initiated for ${viewer.phone}, amount ${amount}, paymentId: ${paymentId}`);
  payments.set(paymentId, { viewer, amount, creator, business, media, success: false });
  return { id: paymentId };
};

const confirmPayment = async (paymentId) => {
  const payment = payments.get(paymentId);
  if (!payment) throw new Error("Payment not found");

  payment.success = true;
  mediaService.unlock(payment.media);

  const fee = payment.amount * 0.05;
  const creatorAmount = payment.amount - fee;
  console.log(`Payment confirmed. Paid ${creatorAmount} to creator, ${fee} to business`);
  payments.set(paymentId, payment);
};

export default { stkPush, confirmPayment };

