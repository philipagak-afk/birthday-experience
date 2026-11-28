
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
    <section className="bg-[#100607] px-6 py-32 text-[#f5eee9] md:px-16">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="mb-8 text-xs font-semibold tracking-[0.4em] text-[#d99aaa] uppercase">
            The little things
          </p>

          <h2 className="max-w-3xl font-serif text-5xl leading-[1.05] md:text-8xl">
            A few things
            <br />
            <span className="italic text-[#d99aaa]">
              I adore about you.
            </span>
          </h2>

          <p className="mt-8 max-w-md text-sm leading-8 text-white/50">
            There are probably a hundred more, but let's start with these.
            Open each one.
          </p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2">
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
                className={`group min-h-[230px] border p-8 text-left transition-colors duration-500 md:p-10 ${
                  isOpen
                    ? "border-[#d99aaa]/60 bg-[#241219]"
                    : "border-white/10 bg-white/[0.02] hover:border-[#d99aaa]/40"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-[0.3em] text-[#d99aaa]">
                    {item.number}
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/70 transition-all duration-300 group-hover:border-[#d99aaa] group-hover:text-[#d99aaa]">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </div>

                <h3 className="mt-12 font-serif text-3xl md:text-4xl">
                  {item.title}
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.p
                      initial={{ opacity: 0, height: 0, y: 10 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0, y: 10 }}
                      transition={{ duration: 0.35 }}
                      className="mt-6 max-w-md overflow-hidden text-sm leading-8 text-white/65"
                    >
                      {item.message}
                    </motion.p>
                  )}
                </AnimatePresence>

                <p className="mt-8 text-[10px] tracking-[0.25em] text-white/30 uppercase">
                  {isOpen ? "Close this note" : "Open this note"}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ThingsIAdore;
