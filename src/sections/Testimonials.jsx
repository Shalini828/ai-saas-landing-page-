import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "Armory completely transformed how our company deploys AI workflows. We went from weeks of setup to launch in days.",
    name: "Emily Carter",
    role: "Product Lead • FutureStack",
    avatar: "EC",
  },
  {
    quote:
      "The automation layer feels like magic. Our team now focuses on strategy while the platform handles the heavy lifting.",
    name: "Sarah Johnson",
    role: "Operations Lead • Nova Labs",
    avatar: "SJ",
  },
  {
    quote:
      "The best AI platform we've ever integrated into our business. It simply works across every workflow we care about.",
    name: "David Kim",
    role: "Founder • AIWorks",
    avatar: "DK",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const activeTestimonial = testimonials[activeIndex];

  return (
    <section className="bg-[#101010] px-4 pb-20 pt-24 text-white sm:px-6 md:px-8 lg:px-10 lg:pb-24 lg:pt-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col items-center text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-yellow-500">
            Customer stories
          </p>
          <h2 className="mx-auto mb-4 max-w-3xl text-5xl font-bold text-white">
            Trusted by teams building fast.
          </h2>
          <p className="mb-16 max-w-xl text-center text-gray-400">
            Leaders use Armory to launch products, automate operations, and ship
            with confidence.
          </p>
        </div>

        <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-[#141414] p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonial.name}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl border border-white/10 bg-[#101010] p-10"
            >
              <div className="mb-8 flex justify-center gap-1 text-yellow-500">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={18} fill="currentColor" />
                ))}
              </div>

              <p className="mb-8 text-center text-xl leading-relaxed text-white">
                “{activeTestimonial.quote}”
              </p>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center">
                  <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-full bg-yellow-500 font-bold text-black">
                    {activeTestimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">
                      {activeTestimonial.name}
                    </h4>
                    <p className="text-sm text-gray-400">
                      {activeTestimonial.role}
                    </p>
                  </div>
                </div>

                <div className="rounded-full border border-yellow-500/30 bg-[#1a1a1a] px-4 py-2 text-sm text-yellow-400">
                  +4.9 / 5
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((item, index) => (
              <button
                key={item.name}
                aria-label={`Show testimonial from ${item.name}`}
                onClick={() => setActiveIndex(index)}
                className={`rounded-full transition ${
                  activeIndex === index
                    ? "h-2 w-6 bg-yellow-500"
                    : "h-2 w-2 bg-gray-600"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
