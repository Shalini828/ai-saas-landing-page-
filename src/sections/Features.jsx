import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, Bot, Plug, Zap } from "lucide-react";

const featureCards = [
  {
    title: "AI Agents",
    description:
      "Deploy autonomous agents that can reason, act, and coordinate across your business workflows.",
    icon: Bot,
  },
  {
    title: "Analytics",
    description:
      "Track performance in real time with executive-ready insights and live monitoring.",
    icon: BarChart3,
  },
  {
    title: "Integrations",
    description:
      "Connect your stack instantly with APIs, CRM tools, and enterprise systems.",
    icon: Plug,
  },
  {
    title: "Workflow Automation",
    description:
      "Orchestrate repetitive tasks and approvals with elegant, low-friction automation.",
    icon: Zap,
  },
];

export default function Features() {
  const [active, setActive] = useState(0);
  const [mobile, setMobile] = useState(() => window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (mobile) {
    return (
      <section className="bg-[#0b0b0b] px-4 py-20 text-white sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-5xl"
        >
          <h2 className="mb-3 text-4xl font-light sm:text-5xl">
            Platform Features
          </h2>
          <p className="mb-8 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            Build faster with adaptable AI systems that fit your operations,
            data, and growth strategy.
          </p>

          {featureCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                whileHover={{ scale: 1.01, y: -4 }}
                className="mb-4 w-full overflow-hidden rounded-[24px] border border-white/10 bg-[#151515]"
              >
                <button
                  onClick={() => setActive(index)}
                  className="w-full p-6 text-left"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent)]/10">
                    <Icon size={22} className="text-[var(--accent)]" />
                  </div>
                  <span className="text-xl font-semibold">{card.title}</span>
                </button>

                {active === index && (
                  <div className="px-6 pb-6 text-sm leading-7 text-gray-400">
                    {card.description}
                  </div>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </section>
    );
  }

  return (
    <section className="bg-[#0b0b0b] px-4 py-20 text-white sm:px-6 md:px-8 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 max-w-3xl"
        >
          <h2 className="text-4xl font-light sm:text-5xl lg:text-6xl">
            Platform Features
          </h2>
          <p className="mt-4 text-sm leading-7 text-gray-400 sm:text-base">
            Build faster with adaptable AI systems that fit your operations,
            data, and growth strategy.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {featureCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                whileHover={{ scale: 1.02, y: -6 }}
                transition={{ duration: 0.25 }}
                onMouseEnter={() => setActive(index)}
                className={`group relative w-full min-h-[240px] rounded-[28px] border p-8 transition-all duration-300 ${
                  active === index
                    ? "scale-[1.01] border-[var(--accent)]/40 bg-[#1c1c1c] shadow-[0_0_40px_rgba(245,197,24,0.15)]"
                    : "border-white/10 bg-[#151515] hover:border-white/20"
                }`}
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#101010]">
                  <Icon size={24} className="text-[var(--accent)]" />
                </div>

                <h3 className="mb-3 text-2xl font-semibold sm:text-3xl">
                  {card.title}
                </h3>
                <p className="max-w-md text-sm leading-7 text-gray-400 sm:text-base">
                  {card.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
