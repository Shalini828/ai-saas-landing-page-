import PricingCard from "../components/PricingCard";

const pricing = {
  Starter: {
    monthly: {
      INR: 999,
      USD: 12,
      EUR: 10,
    },
    annual: {
      INR: Math.round(999 * 12 * 0.8),
      USD: Math.round(12 * 12 * 0.8),
      EUR: Math.round(10 * 12 * 0.8),
    },
  },

  Pro: {
    monthly: {
      INR: 2499,
      USD: 29,
      EUR: 25,
    },
    annual: {
      INR: Math.round(2499 * 12 * 0.8),
      USD: Math.round(29 * 12 * 0.8),
      EUR: Math.round(25 * 12 * 0.8),
    },
  },

  Enterprise: {
    monthly: {
      INR: 5999,
      USD: 69,
      EUR: 59,
    },
    annual: {
      INR: Math.round(5999 * 12 * 0.8),
      USD: Math.round(69 * 12 * 0.8),
      EUR: Math.round(59 * 12 * 0.8),
    },
  },
};

export default pricing;