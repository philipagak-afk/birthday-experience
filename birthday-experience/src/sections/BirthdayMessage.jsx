
import { motion } from "framer-motion";

function BirthdayMessage() {
  return (
    <section
      id="message"
      className="relative overflow-hidden bg-[#f1e8df] px-6 py-32 text-[#251319] md:px-16"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-20 top-20 h-80 w-80 rounded-full bg-[#d9a6ad]/20 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">

        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-xs font-semibold tracking-[0.4em] text-[#a35c6d] uppercase"
        >
          A few words for you
        </motion.p>

        {/* Letter */}
        <div className="grid gap-16 md:grid-cols-[1fr_1.5fr]">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="font-serif text-5xl leading-[1.1] md:text-7xl">
              To someone
              <br />
              <span className="italic text-[#a35c6d]">
                wonderful.
              </span>
            </h2>

            <div className="mt-10 h-px w-20 bg-[#a35c6d]" />

            <p className="mt-6 text-xs tracking-[0.25em] text-[#8b7478] uppercase">
              Written with intention
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="max-w-2xl"
          >
            <p className="mb-8 font-serif text-2xl leading-relaxed md:text-3xl">
              I don't think you realise how much a simple conversation can
              change someone's day.
            </p>

            <div className="space-y-6 text-sm leading-8 text-[#66555a] md:text-base">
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

            <div className="mt-12">
              <p className="font-serif text-2xl italic text-[#a35c6d]">
                With love,
              </p>

              <p className="mt-2 text-xs font-semibold tracking-[0.3em] uppercase">
                Someone who appreciates you
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default BirthdayMessage;
