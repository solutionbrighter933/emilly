import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { getUncachableStripeClient, getStripePublishableKey } from "./stripeClient";

const PRODUCT_PRICES = {
  pix: 3987,
  card: 4824,
};

const PRODUCT_NAME = 'ALIMOSTY - Marmita Elétrica';
const PRODUCT_DESCRIPTION = 'Marmita elétrica de aço inoxidável com aquecimento rápido';

export async function registerRoutes(app: Express): Promise<Server> {
  app.get('/api/stripe/config', async (_req: Request, res: Response) => {
    try {
      const publishableKey = await getStripePublishableKey();
      res.json({ publishableKey });
    } catch (error: any) {
      console.error('Error getting Stripe config:', error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post('/api/checkout/create-session', async (req: Request, res: Response) => {
    try {
      const { email, phone, address, paymentMethod } = req.body;
      
      if (!email) {
        return res.status(400).json({ error: 'Email is required' });
      }

      const amount = paymentMethod === 'pix' ? PRODUCT_PRICES.pix : PRODUCT_PRICES.card;
      
      const stripe = await getUncachableStripeClient();
      
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        mode: 'payment',
        line_items: [
          {
            price_data: {
              currency: 'brl',
              product_data: {
                name: PRODUCT_NAME,
                description: PRODUCT_DESCRIPTION,
              },
              unit_amount: amount,
            },
            quantity: 1,
          },
        ],
        customer_email: email,
        metadata: {
          phone: phone || '',
          cep: address?.cep || '',
          estado: address?.estado || '',
          cidade: address?.cidade || '',
          bairro: address?.bairro || '',
          rua: address?.rua || '',
          numero: address?.numero || '',
          complemento: address?.complemento || '',
        },
        success_url: `${req.headers.origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${req.headers.origin}/checkout`,
      });

      res.json({ sessionId: session.id, url: session.url });
    } catch (error: any) {
      console.error('Error creating checkout session:', error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post('/api/checkout/create-payment-intent', async (req: Request, res: Response) => {
    try {
      const { email, phone, address, paymentMethod } = req.body;
      
      if (!email) {
        return res.status(400).json({ error: 'Email is required' });
      }

      const amount = paymentMethod === 'pix' ? PRODUCT_PRICES.pix : PRODUCT_PRICES.card;
      
      const stripe = await getUncachableStripeClient();
      
      const paymentIntent = await stripe.paymentIntents.create({
        amount: amount,
        currency: 'brl',
        automatic_payment_methods: {
          enabled: true,
        },
        metadata: {
          email: email || '',
          phone: phone || '',
          cep: address?.cep || '',
          estado: address?.estado || '',
          cidade: address?.cidade || '',
          bairro: address?.bairro || '',
          rua: address?.rua || '',
          numero: address?.numero || '',
          complemento: address?.complemento || '',
        },
      });

      res.json({ 
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id 
      });
    } catch (error: any) {
      console.error('Error creating payment intent:', error);
      res.status(500).json({ error: error.message });
    }
  });

  app.get('/api/checkout/session/:sessionId', async (req: Request, res: Response) => {
    try {
      const { sessionId } = req.params;
      const stripe = await getUncachableStripeClient();
      
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      
      res.json({
        status: session.payment_status,
        customerEmail: session.customer_details?.email,
        amountTotal: session.amount_total,
      });
    } catch (error: any) {
      console.error('Error retrieving session:', error);
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
