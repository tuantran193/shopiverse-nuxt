import stripe from "stripe";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { amount } = body;

  // Validate amount
  const amountNumber = Math.round(Number(amount));

  if (!amountNumber || isNaN(amountNumber) || amountNumber < 50) {
    throw createError({
      statusCode: 400,
      statusMessage: `Amount must be at least 50 cents (0.50 USD). Current amount: ${amountNumber} cents`,
    });
  }

  const config = useRuntimeConfig(event);
  const { stripeSK } = config;
  const stripeApp = stripe(stripeSK);

  const paymentIntent = await stripeApp.paymentIntents.create({
    amount: amountNumber,
    currency: "USD",
    automatic_payment_methods: {
      enabled: true,
    },
  });

  const clientSecret = paymentIntent.client_secret;

  return clientSecret;
});
