import { loadStripe } from '@stripe/stripe-js';

// Stripe public key (publishable key) yahan do
const stripePromise = loadStripe('YOUR_PUBLISHABLE_KEY');

const CheckoutButton = () => {
  const handleClick = async () => {
    const stripe = await stripePromise;

    // Call your Python backend to create a Checkout Session
    const response = await fetch('http://localhost:8000/create-checkout-session/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        // optional: item details you want to send
      }),
    });

    const session = await response.json();

    // Redirect to Stripe Checkout
    const result = await stripe.redirectToCheckout({
      sessionId: session.id,
    });

    if (result.error) {
      console.error(result.error.message);
    }
  };

  return (
    <button onClick={handleClick}>Pay Now</button>
  );
};

export default CheckoutButton;
