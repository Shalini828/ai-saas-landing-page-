import { motion } from "framer-motion";
import { Brain, Bot, Zap, BarChart3, Sparkles } from "lucide-react";

const cards = [
  {
    title: "AI Strategy",
    desc: "Design AI roadmaps that align with your business goals and measurable impact.",
    icon: Brain,
  },
  {
    title: "Custom Agents",
    desc: "Deploy intelligent AI agents tailored to your enterprise workflows.",
    icon: Bot,
  },
  {
    title: "Process Automation",
    desc: "Automate repetitive tasks and orchestrate complex workflows.",
    icon: Zap,
  },
  {
    title: "Data Intelligence",
    desc: "Transform enterprise data into real-time actionable insights.",
    icon: BarChart3,
  },
];

export default function HeroCards() {
  return (
    <div className="relative mx-auto h-[74vh] w-full max-w-[620px] sm:h-[80vh] sm:max-w-[680px] lg:h-[86vh]">
      <div className="absolute left-[8%] right-[8%] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[var(--accent)]/45 to-transparent" />
      <div className="absolute left-1/2 top-[8%] h-[84%] w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[var(--accent)]/45 to-transparent" />

      <motion.div
        animate={{ rotate: 360, scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        className="absolute left-1/2 top-1/2 z-30 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--accent)]/40 bg-[#151515] shadow-[0_0_80px_rgba(245,197,24,0.22)] sm:h-24 sm:w-24"
      >
        <Sparkles className="text-[var(--accent)]" size={30} />
      </motion.div>

      {cards.map((item, index) => {
        const Icon = item.icon;
        const positions = [
          "left-0 top-0",
          "right-0 top-0",
          "left-0 bottom-0",
          "right-0 bottom-0",
        ];

        return (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.14, duration: 0.55 }}
            whileHover={{ scale: 1.03, y: -8 }}
            className={`hero-card-shell absolute ${positions[index]} h-[27%] w-[43%] rounded-[24px] border border-white/10 bg-[#101010]/95 p-5 shadow-[0_0_40px_rgba(0,0,0,0.2)] transition-all duration-300 sm:h-[30%] sm:w-[44%] sm:rounded-[28px] sm:p-7 lg:h-[31%]`}
          >
            <div className="absolute inset-2 rounded-[20px] border border-white/10 sm:inset-3 sm:rounded-[24px]" />

            <div className="hero-card-icon mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-[#0c0c0c] sm:mb-6 sm:h-14 sm:w-14">
              <Icon size={24} className="text-[var(--accent)] sm:size-[28px]" />
            </div>

            <h3 className="mb-2 text-xl font-semibold text-white sm:mb-3 sm:text-2xl">
              {item.title}
            </h3>

            <p className="text-sm leading-6 text-white/60 sm:text-base sm:leading-7">
              {item.desc}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}
