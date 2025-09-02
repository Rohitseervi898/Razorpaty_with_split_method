import { razorpay } from "../utils/razorpay.js";

const createOrder = async (req, res) => {
  try {
    let { amount, merchantId } = req.body;
    amount = Number(amount);
    if (!amount || isNaN(amount) || amount <= 0) {
      return res.status(400).json({ error: "Invalid amount" });
    }

    // If frontend sent rupees (e.g. 500), convert to paise.
    // If frontend already sent paise (e.g. 50000), leave as-is.
    const amountPaise = amount < 1000 ? Math.round(amount * 100) : Math.round(amount);

    const options = {
      amount: amountPaise,
      currency: "INR",
    };

    // Add transfers only when merchantId is present and valid-ish
    if (merchantId && typeof merchantId === "string" && merchantId.startsWith("acc_")) {
      const merchantShare = Math.floor(amountPaise * 0.4);
      const adminShare = amountPaise - merchantShare;
      options.transfers = [
        {
          account: merchantId,
          amount: merchantShare,
          currency: "INR",
          notes: { role: "merchant" },
        },
        {
          account: "acc_RChOMmF1uwb8JW",
          amount: adminShare,
          currency: "INR",
          notes: { role: "admin" },
        },
      ];
    }

    const order = await razorpay.orders.create(options);

    // Return minimal shape frontend expects
    return res.json({ id: order.id, amount: order.amount, raw: order });
  } catch (error) {
    console.error("Create order error:", error);
    const message = error?.error?.description || error?.message || JSON.stringify(error);
    return res.status(500).json({ error: message });
  }
};

export { createOrder };