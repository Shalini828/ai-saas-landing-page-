import { useState } from "react";
import { motion } from "framer-motion";
import pricing from "../data/pricing";
import PricingCard from "../components/PricingCard";

function Pricing() {
  const [billing, setBilling] = useState("monthly");

  return (
    <section className="bg-[#101010] px-6 py-24 text-white">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-5xl font-bold text-white">Pricing</h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-gray-400">
            Flexible plans for startups and enterprises with transparent pricing
            and real deployment support.
          </p>
        </motion.div>

        <div className="mb-12 flex justify-center">
          <div className="flex gap-1 rounded-full bg-[#1a1a1a] p-1">
            <button
              onClick={() => setBilling("monthly")}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                billing === "monthly"
                  ? "bg-yellow-500 text-black"
                  : "text-gray-400"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBilling("annual")}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                billing === "annual"
                  ? "bg-yellow-500 text-black"
                  : "text-gray-400"
              }`}
            >
              Annual
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="pb-32"
        >
          <div className="grid grid-cols-1 gap-6 items-stretch md:grid-cols-3">
            {Object.entries(pricing).map(([plan, value], index) => (
              <PricingCard
                key={plan}
                plan={plan}
                billing={billing}
                monthlyPrice={value.monthly.INR}
                annualPrice={value.annual.INR}
                symbol="₹"
                isPopular={plan === "Pro"}
                delay={index * 0.1}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Pricing;
