import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const stats = [
  { value: 500, suffix: "+", label: "Workflows Automated" },
  { value: 120, suffix: "+", label: "Enterprise Clients" },
  { value: 99.99, suffix: "%", label: "Uptime" },
  { value: 15, suffix: "M+", label: "AI Requests / Month" },
];

function CountUp({ value, suffix }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const duration = 1100;
    const startTime = performance.now();

    const frame = (timestamp) => {
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(value * eased);

      if (progress < 1) {
        requestAnimationFrame(frame);
      }
    };

    requestAnimationFrame(frame);
  }, [value]);

  const formatted =
    Number.isInteger(value) || value % 1 === 0
      ? `${Math.round(displayValue)}${suffix}`
      : `${displayValue.toFixed(2).replace(/\.00$/, "")}${suffix}`;

  return <span>{formatted}</span>;
}

export default function Stats() {
  return (
    <section className="bg-[#0b0b0b] px-4 py-20 sm:px-6 md:px-8 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center text-4xl font-light text-white sm:text-5xl lg:text-6xl"
        >
          Trusted Worldwide
        </motion.h2>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              className="flex h-full min-h-[180px] w-full flex-col items-center justify-center rounded-[28px] border border-white/10 bg-[#141414]/90 p-8 text-center shadow-[0_0_30px_rgba(0,0,0,0.2)]"
            >
              <h3 className="text-4xl font-bold text-[var(--accent)] sm:text-5xl">
                <CountUp value={item.value} suffix={item.suffix} />
              </h3>
              <p className="mt-4 text-sm text-gray-400 sm:text-base">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
