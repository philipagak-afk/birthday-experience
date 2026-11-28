
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#100607] text-[#f5eee9]"
    >
      {/* Background image */}
      <motion.div
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img
          src="/images/roses.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-75"
        />
      </motion.div>

      {/* Image overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#100607] via-[#100607]/80 to-[#100607]/10" />

      <div className="absolute inset-0 bg-gradient-to-t from-[#100607] via-transparent to-[#100607]/50" />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col justify-between px-6 py-8 md:px-16 md:py-12">

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex items-center justify-between"
        >
          <span className="text-xs tracking-[0.35em] uppercase">
            A little something
          </span>

          <span className="text-xs tracking-[0.25em] text-white/60 uppercase">
            Made with love
          </span>
        </motion.header>

        {/* Main content */}
        <div className="my-auto w-full max-w-7xl py-24">

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mb-8 text-xs tracking-[0.4em] text-[#e58b9e] uppercase"
          >
            For someone special
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="font-serif font-semibold text-6xl leading-[0.95] tracking-tight drop-shadow-lg sm:text-8xl md:text-[9rem]"
          >
            Today,
            <br />

            <span className="ml-[6%] font-medium italic text-[#e58b9e] drop-shadow-lg">
              is all yours.
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-10 max-w-md md:ml-[8%]"
          >
            <p className="text-sm font-medium leading-8 text-white/90 md:text-base">
              Some people make ordinary days feel a little more special.
              Today is a chance to celebrate one of them.
            </p>

            <a
              href="#message"
              className="group mt-10 inline-flex items-center gap-6 border-b border-[#dc8498]/60 pb-3 text-xs tracking-[0.3em] text-[#dc8498] uppercase transition-all hover:border-[#dc8498] hover:text-white"
            >
              Discover your surprise

              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="flex items-center justify-between border-t border-white/20 pt-6"
        >
          <span className="text-[9px] tracking-[0.3em] text-white/50 uppercase md:text-[10px]">
            A birthday experience
          </span>

          <span className="text-[9px] tracking-[0.3em] text-white/50 uppercase md:text-[10px]">
            Made especially for you
          </span>
        </motion.footer>

      </div>
    </section>
  );
}

export default Hero;
