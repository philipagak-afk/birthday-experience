
import { motion } from "framer-motion";

function BirthdayWish() {
  return (
    <section 
    id="birthday"
    className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-[#100607] px-6 py-32 text-center text-[#f5eee9]">
      <div className="absolute inset-0">
        <img
          src="/images/roses.jpg"
          alt=""
          className="h-full w-full object-cover opacity-35"
        />
      </div>

      <div className="absolute inset-0 bg-[#100607]/65" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#100607] via-transparent to-[#100607]/70" />

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative z-10 mx-auto max-w-4xl"
      >
        <p className="mb-10 text-xs font-semibold tracking-[0.4em] text-[#d99aaa] uppercase">
          Today is your day
        </p>

        <h2 className="font-serif text-6xl leading-[1.05] md:text-8xl">
          Happy Birthday,
          <br />
          <span className="mt-4 inline-block font-medium italic text-[#e58b9e]">
            my cutie pie.
          </span>
        </h2>

        <div className="mx-auto my-12 h-px w-20 bg-[#d99aaa]/70" />

        <p className="mx-auto max-w-xl text-sm font-medium leading-8 text-white/80 md:text-base">
          I hope this new chapter of your life is filled with beautiful
          surprises, peaceful moments, genuine laughter and dreams
          that slowly become reality.
        </p>

        <p className="mt-8 font-serif text-2xl italic text-[#d99aaa]">
          You deserve beautiful things.
        </p>
      </motion.div>
    </section>
  );
}

export default BirthdayWish;
