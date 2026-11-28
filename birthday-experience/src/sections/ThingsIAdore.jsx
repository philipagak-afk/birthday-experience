
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const appreciations = [
  {
    number: "01",
    title: "Your personality",
    message:
      "There's something about the way you express yourself that makes getting to know you such a beautiful experience.",
  },
  {
    number: "02",
    title: "Your little details",
    message:
      "It's the little things about you, even the ones you might not notice, that make you uniquely you.",
  },
  {
    number: "03",
    title: "Your smile",
    message:
      "I hope life gives you countless reasons to smile, because you deserve every bit of happiness that comes with it.",
  },
  {
    number: "04",
    title: "The way you make me feel",
    message:
      "Even from a distance, you've found a way to make ordinary conversations feel like something worth looking forward to.",
  },
];

function ThingsIAdore() {
  const [activeCard, setActiveCard] = useState(null);

  const toggleCard = (index) => {
    setActiveCard(activeCard === index ? null : index);
  };

  return (
    <section 
    id="adore"
    className="relative w-full overflow-hidden bg-[#100607] px-6 py-24 text-[#f5eee9] sm:px-10 md:px-16 md:py-32 lg:px-24 lg:py-40 xl:px-32">
      <div className="pointer-events-none absolute -left-40 top-40 h-[500px] w-[500px] rounded-full bg-[#8e354d]/10 blur-[150px]" />

      <div className="relative mx-auto w-full max-w-[1600px]">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 grid gap-8 lg:mb-28 lg:grid-cols-[1.3fr_0.7fr] lg:items-end"
        >
          <div>
            <p className="mb-8 text-xs font-semibold tracking-[0.4em] text-[#d99aaa] uppercase">
              The little things
            </p>

            <h2 className="font-serif text-5xl leading-[1.05] sm:text-6xl md:text-8xl lg:text-[clamp(5rem,7vw,8rem)]">
              A few things
              <br />
              <span className="italic text-[#d99aaa]">
                I adore about you.
              </span>
            </h2>
          </div>

          <div className="max-w-sm lg:justify-self-end">
            <p className="text-sm leading-8 text-white/55 md:text-base">
              There are probably a hundred more, but let's start with
              these. Each one holds a little reason why you're special
              to me.
            </p>

            <p className="mt-6 text-[10px] font-semibold tracking-[0.3em] text-[#d99aaa] uppercase">
              Select a card to discover
            </p>
          </div>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:gap-8">
          {appreciations.map((item, index) => {
            const isOpen = activeCard === index;

            return (
              <motion.button
                key={item.number}
                type="button"
                onClick={() => toggleCard(index)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`group relative flex min-h-[280px] w-full flex-col border p-8 text-left transition-all duration-500 sm:p-10 lg:min-h-[320px] lg:p-14 ${
                  isOpen
                    ? "border-[#d99aaa]/60 bg-[#241219]"
                    : "border-white/10 bg-white/[0.02] hover:border-[#d99aaa]/40 hover:bg-white/[0.04]"
                }`}
              >
                {/* Card header */}
                <div className="flex w-full items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.3em] text-[#d99aaa]">
                    {item.number}
                  </span>

                  <span className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? "border-[#d99aaa] text-[#d99aaa]"
                      : "border-white/20 text-white/60 group-hover:border-[#d99aaa] group-hover:text-[#d99aaa]"
                  }`}>
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </div>

                {/* Card title */}
                <h3 className="mt-12 max-w-lg font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">
                  {item.title}
                </h3>

                {/* Reveal message */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.p
                      initial={{ opacity: 0, height: 0, y: 12 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0, y: 12 }}
                      transition={{ duration: 0.4 }}
                      className="mt-6 max-w-lg overflow-hidden text-sm leading-8 text-white/65 md:text-base"
                    >
                      {item.message}
                    </motion.p>
                  )}
                </AnimatePresence>

                {/* Footer */}
                <div className="mt-auto flex items-center justify-between pt-12">
                  <span className="text-[10px] font-semibold tracking-[0.25em] text-white/35 uppercase">
                    {isOpen ? "Close this note" : "Open this note"}
                  </span>

                  <span className="h-px w-12 bg-[#d99aaa]/40 transition-all duration-500 group-hover:w-20" />
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Bottom detail */}
        <div className="mt-20 flex items-center justify-between border-t border-white/10 pt-8">
          <span className="text-[10px] tracking-[0.3em] text-white/40 uppercase">
            Little things, big feelings
          </span>

          <span className="font-serif text-xl italic text-[#d99aaa]">
            04 reasons, countless more
          </span>
        </div>
      </div>
    </section>
  );
}

export default ThingsIAdore;
