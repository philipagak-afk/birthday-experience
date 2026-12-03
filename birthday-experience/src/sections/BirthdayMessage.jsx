
import { motion } from "framer-motion";

function BirthdayMessage() {
  return (
    <section
      id="message"
      className="relative w-full overflow-hidden bg-[#f1e8df] px-6 py-24 text-[#251319] sm:px-10 md:px-16 md:py-32 lg:px-24 lg:py-40 xl:px-32"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-20 top-20 h-96 w-96 rounded-full bg-[#d9a6ad]/20 blur-[140px]" />

      <div className="relative mx-auto w-full max-w-[1600px]">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 flex items-center gap-6 lg:mb-28"
        >
          <span className="h-px w-12 bg-[#a35c6d]" />

          <p className="text-xs font-semibold tracking-[0.4em] text-[#a35c6d] uppercase">
            A few words for you
          </p>
        </motion.div>

        {/* Main editorial layout */}
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24 xl:gap-36">

          {/* Left heading */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex flex-col justify-between"
          >
            <div>
              <h2 className="font-serif text-6xl leading-[1.05] tracking-tight sm:text-7xl md:text-8xl lg:text-[clamp(5rem,7vw,8rem)]">
                To someone
                <br />
                <span className="italic text-[#a35c6d]">
                  wonderful.
                </span>
              </h2>

              <div className="mt-12 h-px w-24 bg-[#a35c6d]" />
            </div>

            <p className="mt-16 text-xs font-semibold tracking-[0.3em] text-[#8b7478] uppercase lg:mt-24">
              Written with intention
            </p>
          </motion.div>

          {/* Right letter */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-full lg:pt-4"
          >
            <p className="mb-10 max-w-2xl font-serif text-3xl leading-[1.35] sm:text-4xl lg:text-5xl">
              I don't think you realise how much a simple conversation can
              change someone's day.
            </p>

            <div className="max-w-2xl space-y-7 text-sm leading-8 text-[#66555a] sm:text-base sm:leading-9 lg:text-lg">
              <p>
                Somewhere between our first conversations and all the little
                moments we've shared, you became someone I genuinely look
                forward to hearing from.
              </p>

              <p>
                It's funny how someone can come into your life unexpectedly
                and slowly become such a beautiful part of it.
              </p>

              <p>
                Today, I just want you to know that you're appreciated.
                Not just because it's your birthday, but because of the
                person you are.
              </p>

              <p>
                I hope this new chapter brings you beautiful memories,
                genuine happiness and everything your heart has been
                quietly wishing for.
              </p>
            </div>

            <div className="mt-16 border-t border-[#a35c6d]/20 pt-8">
              <p className="font-serif text-3xl italic text-[#a35c6d]">
                With love,
              </p>

              <p className="mt-3 text-xs font-semibold tracking-[0.3em] uppercase">
                Someone who appreciates you
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom detail */}
        <div className="mt-24 flex items-center justify-between border-t border-[#a35c6d]/20 pt-6">
          <span className="text-[10px] tracking-[0.25em] text-[#8b7478] uppercase">
            A birthday letter
          </span>

          <span className="font-serif text-xl italic text-[#a35c6d]">
            01 / A special note
          </span>
        </div>
      </div>
    </section>
  );
}

export default BirthdayMessage;
