import { memo } from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const planFeatures = {
  Starter: [
    "5 Workflows",
    "10K AI Requests",
    "Basic Analytics",
    "Email Support",
  ],
  Pro: [
    "Unlimited Workflows",
    "500K AI Requests",
    "Advanced Analytics",
    "Priority Support",
    "Custom Agents",
  ],
  Enterprise: [
    "Everything in Pro",
    "Dedicated Infrastructure",
    "SLA Guarantee",
    "24/7 Support",
    "Custom Integrations",
  ],
};

function PricingCard({
  plan,
  billing,
  monthlyPrice,
  annualPrice,
  symbol,
  isPopular,
  delay,
}) {
  const currentPrice = billing === "annual" ? annualPrice : monthlyPrice;
  const originalPrice = billing === "annual" ? monthlyPrice : null;
  const features = planFeatures[plan] ?? [];

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -8, scale: isPopular ? 1.05 : 1.01 }}
      className={`relative flex h-full flex-col rounded-2xl border p-8 ${
        isPopular
          ? "border-yellow-500/60 bg-[#141414] shadow-[0_0_30px_rgba(234,179,8,0.15)]"
          : "border-white/10 bg-[#141414]"
      }`}
    >
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-yellow-500 px-4 py-1 text-xs font-bold text-black">
          Most Popular
        </div>
      )}

      <h3 className="mb-2 text-2xl font-bold text-white">{plan}</h3>
      <p className="mb-6 text-sm text-gray-400">
        {plan === "Starter"
          ? "Perfect for teams getting started with AI automation."
          : plan === "Pro"
            ? "Built for fast-growing teams scaling intelligent workflows."
            : "For enterprises that need dedicated infrastructure and support."}
      </p>

      <div className="mb-8 flex items-end gap-3">
        <p className="text-5xl font-black text-white">
          {symbol}
          {currentPrice}
        </p>
        {billing === "annual" && originalPrice !== null && (
          <span className="pb-1 text-sm text-gray-400 line-through">
            {symbol}
            {originalPrice}
          </span>
        )}
      </div>

      {billing === "annual" && (
        <p className="mb-8 text-sm font-semibold text-yellow-500">
          Save 20% with annual billing
        </p>
      )}

      <ul className="mb-8 flex flex-1 flex-col gap-3">
        {features.map((feature) => (
          <li
            key={feature}
            className="flex items-center gap-3 text-sm text-gray-300"
          >
            <CheckCircle className="h-4 w-4 shrink-0 text-yellow-500" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <button
        className={`mt-auto w-full rounded-xl py-3 font-semibold transition ${
          isPopular
            ? "bg-yellow-500 text-black hover:bg-yellow-400"
            : "border border-white/20 text-white hover:border-yellow-500/50"
        }`}
      >
        Choose Plan
      </button>
    </motion.article>
  );
}

export default memo(PricingCard);
