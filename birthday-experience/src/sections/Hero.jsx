
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#100607] text-[#f5eee9]"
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
          className="h-full w-full object-cover object-[65%_center] opacity-70"
        />
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#100607] via-[#100607]/75 to-[#100607]/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#100607] via-transparent to-[#100607]/40" />

      {/* Main layout */}
      <div className="relative z-10 flex min-h-screen flex-1 flex-col justify-between px-6 py-7 sm:px-10 md:px-16 md:py-10 lg:px-24 lg:py-12 xl:px-32">

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex items-center justify-between border-b border-white/15 pb-6"
        >
          <span className="text-[10px] font-semibold tracking-[0.35em] uppercase md:text-xs">
            A little something
          </span>

          <span className="text-[10px] tracking-[0.25em] text-white/60 uppercase md:text-xs">
            Made with love
          </span>
        </motion.header>

        {/* Hero content */}
        <div className="my-auto grid w-full grid-cols-1 items-center py-20 lg:grid-cols-[1.2fr_0.8fr] lg:py-24">

          <div className="relative z-10">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="mb-8 text-xs font-semibold tracking-[0.4em] text-[#e58b9e] uppercase md:text-sm"
            >
              For someone special
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="font-serif text-[clamp(4.5rem,9vw,10rem)] font-semibold leading-[0.88] tracking-[-0.06em] drop-shadow-xl"
            >
              Today,
              <br />
              <span className="ml-[5%] inline-block font-medium italic text-[#e58b9e]">
                is all yours.
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1 }}
              className="mt-12 max-w-lg lg:ml-[8%]"
            >
              <p className="text-sm font-medium leading-8 text-white/90 md:text-base lg:text-lg">
                Some people make ordinary days feel a little more special.
                Today is a chance to celebrate one of them.
              </p>

              <a
                href="#message"
                className="group mt-10 inline-flex items-center gap-6 border-b border-[#dc8498]/60 pb-3 text-xs font-semibold tracking-[0.3em] text-[#dc8498] uppercase transition-all hover:border-[#dc8498] hover:text-white"
              >
                Discover your surprise

                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            </motion.div>
          </div>

          {/* Desktop decorative space */}
          <div className="hidden lg:block" />
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="flex items-center justify-between border-t border-white/20 pt-6"
        >
          <span className="text-[9px] font-medium tracking-[0.3em] text-white/50 uppercase md:text-[10px]">
            A birthday experience
          </span>

          <span className="text-[9px] font-medium tracking-[0.3em] text-white/50 uppercase md:text-[10px]">
            Made especially for you
          </span>
        </motion.footer>
      </div>
    </section>
  );
}

export default Hero;
