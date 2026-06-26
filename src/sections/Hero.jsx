import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, Zap } from "lucide-react";
import HeroCards from "../components/HeroCards";
import useMousePosition from "../hooks/useMousePosition";

const particles = [
  { top: "12%", left: "18%", size: 5, delay: 0, duration: 13 },
  { top: "22%", left: "82%", size: 4, delay: 1.6, duration: 11 },
  { top: "72%", left: "24%", size: 6, delay: 0.8, duration: 15 },
  { top: "78%", left: "78%", size: 4, delay: 2.4, duration: 12 },
];

export default function Hero() {
  const { x, y } = useMousePosition();
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    let index = 0;
    const target = "AI";
    const timer = window.setInterval(() => {
      setTypedText(target.slice(0, index + 1));
      index += 1;
      if (index === target.length) {
        window.clearInterval(timer);
      }
    }, 180);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <main>
      <section className="relative isolate overflow-hidden bg-[#101010]">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 transition-all duration-300"
            style={{
              background: `radial-gradient(
                700px circle at ${x}px ${y}px,
                rgba(245, 197, 24, 0.14),
                transparent 60%
              )`,
            }}
          />

          <div className="hero-shell absolute inset-0" />

          <div className="absolute left-[-180px] top-1/2 h-[620px] w-[620px] -translate-y-1/2 rounded-full bg-[var(--accent)]/6 blur-[180px]" />
          <div className="absolute right-[-160px] top-1/2 h-[620px] w-[620px] -translate-y-1/2 rounded-full bg-[var(--accent)]/5 blur-[180px]" />
          <div className="absolute inset-x-[12%] top-1/2 h-[34rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(245,197,24,0.16)_0%,rgba(245,197,24,0.04)_35%,transparent_72%)] blur-3xl" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/85 to-transparent" />

          {particles.map((particle, index) => (
            <motion.span
              key={index}
              className="absolute rounded-full bg-[var(--accent)]/80"
              style={{
                top: particle.top,
                left: particle.left,
                width: particle.size,
                height: particle.size,
                boxShadow: "0 0 16px rgba(245, 197, 24, 0.7)",
              }}
              animate={{
                opacity: [0.2, 0.9, 0.2],
                scale: [0.8, 1.2, 0.8],
                y: [0, 22, 0],
              }}
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl items-center px-4 py-24 sm:px-6 md:px-8 lg:px-10">
          <div className="grid w-full items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative flex min-h-[70vh] items-center lg:min-h-[80vh]"
            >
              <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-5 py-2 text-sm text-[var(--accent)] backdrop-blur">
                  <Sparkles size={14} />
                  AI-powered automation platform
                </div>

                <h1 className="text-5xl font-light leading-[0.95] text-white sm:text-6xl lg:text-7xl xl:text-8xl">
                  Power your
                  <br />
                  future with{" "}
                  <span className="relative inline-flex items-center font-medium text-[var(--accent)]">
                    <span>{typedText}</span>
                    <span className="ml-0.3 inline-block h-[0.8em] w-[0.08em] translate-y-[0.05em] bg-[var(--accent)] align-middle [animation:blinkLine_0.9s_ease-in-out_infinite]" />
                  </span>
                </h1>

                <p className="mt-8 max-w-xl text-lg leading-8 text-white/70 sm:text-xl">
                  Launch enterprise-grade copilots, automated workflows, and
                  real-time decisions with Armory.
                </p>

                <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-start">
                  <button className="group relative overflow-hidden rounded-2xl border border-[var(--accent)]/40 bg-[var(--accent)] px-8 py-4 font-semibold text-black transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(245,197,24,0.25)]">
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    <span className="relative flex items-center justify-center gap-2">
                      <span>Build a workflow</span>
                      <ArrowRight
                        size={18}
                        className="transition group-hover:translate-x-1"
                      />
                    </span>
                  </button>

                  <button className="group rounded-2xl border border-white/15 bg-white/5 px-8 py-4 text-white transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/60 hover:text-[var(--accent)]">
                    <span className="flex items-center justify-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/10 text-[var(--accent)] [animation:pulse_2.2s_ease-in-out_infinite]">
                        <Play size={14} className="ml-0.5 fill-current" />
                      </span>
                      <span>Watch demo</span>
                    </span>
                  </button>
                </div>

                <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-white/60 lg:justify-start">
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">
                    <span className="mr-2 inline-flex text-[var(--accent)]">
                      <Zap size={14} />
                    </span>
                    24/7 workflow orchestration
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">
                    🔒 Enterprise-ready security
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="flex justify-center lg:justify-end"
            >
              <HeroCards />
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
