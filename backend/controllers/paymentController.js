import Stripe from "stripe";
import Payment from "../models/PaymentModel.js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createCheckoutSession = async (req, res) => {
  try {
    const { bookingId, amount } = req.body;

    if (!bookingId || !amount) {
      return res.status(400).json({ error: "Missing bookingId or amount" });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: { name: `Booking #${bookingId}` },
            unit_amount: amount * 100, // paise
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: "http://localhost:5173/payment/success",
      cancel_url: "http://localhost:5173/payment/cancel",
    });

    // Save in DB as pending
    const payment = new Payment({
      bookingId,
      amount,
      currency: "inr",
      status: "pending",
      stripeSessionId: session.id,
    });
    await payment.save();

    res.json({ id: session.id });
  } catch (err) {
    console.error("Stripe error:", err.message);
    res.status(500).json({ error: "Payment session creation failed" });
  }
};