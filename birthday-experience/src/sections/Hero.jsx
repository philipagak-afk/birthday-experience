
import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#100d0e] text-[#f5eee9]"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute right-[-10%] top-[-20%] h-[600px] w-[600px] rounded-full bg-[#632b3d]/20 blur-[150px]" />

        <div className="absolute bottom-[-20%] left-[-10%] h-[500px] w-[500px] rounded-full bg-[#3e1827]/30 blur-[140px]" />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex min-h-screen flex-col justify-between px-6 py-8 md:px-16 md:py-12">

        {/* Top navigation */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex items-center justify-between"
        >
          <span className="text-sm tracking-[0.35em] uppercase">
            A little something
          </span>

          <span className="text-xs tracking-[0.2em] text-white/40">
            MADE WITH LOVE
          </span>
        </motion.div>

        {/* Hero typography */}
        <div className="mx-auto w-full max-w-7xl py-24">

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mb-8 text-xs tracking-[0.4em] text-[#d99aaa] uppercase"
          >
            For someone special
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="font-serif text-6xl leading-[0.95] tracking-tight sm:text-8xl md:text-[9rem]"
          >
            Today,
            <br />

            <span className="ml-[8%] italic text-[#d99aaa]">
              is all yours.
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="mt-12 flex flex-col gap-8 md:ml-[45%] md:max-w-sm"
          >
            <p className="text-sm leading-8 text-white/50 md:text-base">
              Some people make ordinary days feel a little more special.
              Today is a chance to celebrate one of them.
            </p>

            <a
              href="#message"
              className="group flex w-fit items-center gap-5 border-b border-[#d99aaa]/40 pb-3 text-xs tracking-[0.25em] uppercase transition-colors hover:border-[#d99aaa]"
            >
              Discover your surprise

              <ArrowDownRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
              />
            </a>
          </motion.div>
        </div>

        {/* Bottom details */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="flex items-center justify-between border-t border-white/10 pt-6"
        >
          <span className="text-[10px] tracking-[0.3em] text-white/30 uppercase">
            A birthday experience
          </span>

          <span className="text-[10px] tracking-[0.3em] text-white/30 uppercase">
            Made especially for you
          </span>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;
