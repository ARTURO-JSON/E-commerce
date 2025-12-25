/**
 * Payment Service
 * 
 * This file handles payment processing for Stripe and Paystack.
 * Add your API keys and configuration here.
 * 
 * IMPORTANT: In production, never expose your secret keys in the frontend.
 * These should be handled by a backend server.
 */

// ============================================
// CONFIGURATION - Add your API keys here
// ============================================

// Stripe Configuration
export const STRIPE_CONFIG = {
  // Add your Stripe publishable key here
  // Get it from: https://dashboard.stripe.com/apikeys
  // In Vite, use import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY
  publishableKey: import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_your_stripe_publishable_key_here',

  // Stripe API endpoint (you'll need to create this on your backend)
  // This should be a secure endpoint that uses your secret key
  // In Vite, use import.meta.env.VITE_STRIPE_API_ENDPOINT
  apiEndpoint: import.meta.env.VITE_STRIPE_API_ENDPOINT || '/api/stripe/create-checkout-session',
}

// Paystack Configuration
export const PAYSTACK_CONFIG = {
  // Add your Paystack public key here
  // Get it from: https://dashboard.paystack.com/#/settings/developer
  // In Vite, use import.meta.env.VITE_PAYSTACK_PUBLIC_KEY
  publicKey: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || 'pk_test_your_paystack_public_key_here',

  // Paystack API endpoint (you'll need to create this on your backend)
  // In Vite, use import.meta.env.VITE_PAYSTACK_API_ENDPOINT
  apiEndpoint: import.meta.env.VITE_PAYSTACK_API_ENDPOINT || '/api/paystack/initialize',
}

// ============================================
// PAYMENT PROCESSING FUNCTIONS
// ============================================

/**
 * Process payment with Stripe
 * @param {Object} orderData - Order information including items, shipping, and total
 * @returns {Promise} - Redirects to Stripe checkout
 */
export const processStripePayment = async (orderData) => {
  try {
    // Option 1: Using Stripe Checkout (Recommended)
    // This redirects to Stripe's hosted checkout page
    const response = await fetch(STRIPE_CONFIG.apiEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        items: orderData.items,
        shippingInfo: orderData.shippingInfo,
        total: orderData.total,
        currency: 'usd',
        successUrl: `${window.location.origin}/payment/success?session_id={CHECKOUT_SESSION_ID}&provider=stripe`,
        cancelUrl: `${window.location.origin}/checkout`,
      }),
    })

    if (!response.ok) {
      throw new Error('Failed to create Stripe checkout session')
    }

    const { sessionId, url } = await response.json()

    // Redirect to Stripe Checkout
    if (url) {
      window.location.href = url
    } else if (sessionId) {
      // If using Stripe.js, you would load Stripe and redirect to checkout
      // For now, we'll redirect to a URL
      window.location.href = `https://checkout.stripe.com/pay/${sessionId}`
    }

    // Option 2: Using Stripe Elements (Embedded form)
    // Uncomment below if you want to use Stripe Elements instead
    /*
    const stripe = await loadStripe(STRIPE_CONFIG.publishableKey)
    const { error } = await stripe.redirectToCheckout({
      sessionId: sessionId
    })
    if (error) {
      throw error
    }
    */
  } catch (error) {
    console.error('Stripe payment error:', error)
    throw error
  }
}

/**
 * Process payment with Paystack
 * @param {Object} orderData - Order information including items, shipping, and total
 * @returns {Promise} - Redirects to Paystack payment page
 */
export const processPaystackPayment = async (orderData) => {
  try {
    // Initialize Paystack payment
    const response = await fetch(PAYSTACK_CONFIG.apiEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: orderData.shippingInfo.email,
        amount: Math.round(orderData.total * 100), // Convert to kobo (smallest currency unit)
        currency: 'NGN', // or 'USD', 'GHS', 'ZAR', 'KES' depending on your region
        reference: `ORDER_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        metadata: {
          items: orderData.items,
          shippingInfo: orderData.shippingInfo,
          total: orderData.total,
        },
        callback_url: `${window.location.origin}/payment/success?reference={REFERENCE}&provider=paystack`,
        cancel_url: `${window.location.origin}/checkout`,
      }),
    })

    if (!response.ok) {
      throw new Error('Failed to initialize Paystack payment')
    }

    const { authorization_url, access_code } = await response.json()

    // Redirect to Paystack payment page
    if (authorization_url) {
      window.location.href = authorization_url
    } else if (access_code) {
      // Alternative: Use Paystack inline popup
      // You would need to include Paystack's inline script
      window.location.href = `https://checkout.paystack.com/${access_code}`
    }
  } catch (error) {
    console.error('Paystack payment error:', error)
    throw error
  }
}

/**
 * Verify payment status (to be called after redirect from payment gateway)
 * @param {string} paymentId - Payment session ID or reference
 * @param {string} provider - 'stripe' or 'paystack'
 * @returns {Promise<Object>} - Payment verification result
 */
export const verifyPayment = async (paymentId, provider) => {
  try {
    const endpoint = provider === 'stripe'
      ? '/api/stripe/verify-payment'
      : '/api/paystack/verify-payment'

    const response = await fetch(`${endpoint}?id=${paymentId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error('Payment verification failed')
    }

    return await response.json()
  } catch (error) {
    console.error('Payment verification error:', error)
    throw error
  }
}

// ============================================
// SETUP INSTRUCTIONS
// ============================================

/*
 * STRIPE SETUP:
 * 1. Sign up at https://stripe.com
 * 2. Get your publishable key from https://dashboard.stripe.com/apikeys
 * 3. Create a backend endpoint at STRIPE_CONFIG.apiEndpoint that:
 *    - Uses your Stripe secret key (never expose this in frontend!)
 *    - Creates a checkout session using Stripe SDK
 *    - Returns the session ID and URL
 * 4. Add VITE_STRIPE_PUBLISHABLE_KEY to your .env file (Note: Vite uses VITE_ prefix)
 * 5. Add VITE_STRIPE_API_ENDPOINT to your .env file
 *
 * PAYSTACK SETUP:
 * 1. Sign up at https://paystack.com
 * 2. Get your public key from https://dashboard.paystack.com/#/settings/developer
 * 3. Create a backend endpoint at PAYSTACK_CONFIG.apiEndpoint that:
 *    - Uses your Paystack secret key (never expose this in frontend!)
 *    - Initializes a transaction using Paystack API
 *    - Returns the authorization URL
 * 4. Add VITE_PAYSTACK_PUBLIC_KEY to your .env file (Note: Vite uses VITE_ prefix)
 * 5. Add VITE_PAYSTACK_API_ENDPOINT to your .env file
 *
 * BACKEND EXAMPLE (Node.js/Express):
 * 
 * // Stripe endpoint
 * app.post('/api/stripe/create-checkout-session', async (req, res) => {
 *   const session = await stripe.checkout.sessions.create({
 *     payment_method_types: ['card'],
 *     line_items: req.body.items.map(item => ({
 *       price_data: {
 *         currency: 'usd',
 *         product_data: { name: item.name },
 *         unit_amount: item.price * 100,
 *       },
 *       quantity: item.quantity,
 *     })),
 *     mode: 'payment',
 *     success_url: req.body.successUrl,
 *     cancel_url: req.body.cancelUrl,
 *   })
 *   res.json({ sessionId: session.id, url: session.url })
 * })
 *
 * // Paystack endpoint
 * app.post('/api/paystack/initialize', async (req, res) => {
 *   const response = await paystack.transaction.initialize({
 *     email: req.body.email,
 *     amount: req.body.amount,
 *     reference: req.body.reference,
 *     callback_url: req.body.callback_url,
 *   })
 *   res.json({ authorization_url: response.data.authorization_url })
 * })
 */

