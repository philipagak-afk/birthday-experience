
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, MailOpen } from "lucide-react";

function FinalSurprise() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#160c10] px-6 py-32 text-[#f5eee9] md:px-16">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8e354d]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 text-xs font-semibold tracking-[0.4em] text-[#d99aaa] uppercase"
        >
          Before you go...
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-5xl leading-tight md:text-7xl"
        >
          I saved one more
          <br />
          <span className="italic text-[#d99aaa]">thing for you.</span>
        </motion.h2>

        <p className="mx-auto mt-8 max-w-md text-sm leading-8 text-white/50">
          A little letter, written from my heart to yours.
          Take your time with this one.
        </p>

        <div className="mt-20 flex justify-center">
          <motion.button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="group relative flex h-52 w-72 items-center justify-center border border-[#d99aaa]/30 bg-[#29151d] shadow-2xl shadow-black/40 transition-colors hover:border-[#d99aaa]/70 md:h-60 md:w-96"
          >
            <div className="absolute inset-3 border border-white/10" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#d99aaa]/50 text-[#d99aaa]">
                {isOpen ? <MailOpen size={24} /> : <Heart size={24} />}
              </div>

              <span className="font-serif text-2xl italic">
                {isOpen ? "With all my heart" : "A letter for you"}
              </span>

              <span className="mt-4 text-[10px] tracking-[0.3em] text-white/40 uppercase">
                {isOpen ? "Your letter is below" : "Open your surprise"}
              </span>
            </div>
          </motion.button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 35, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: 20, height: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="mx-auto mt-16 max-w-2xl overflow-hidden text-left"
            >
              <div className="border border-[#d99aaa]/20 bg-[#f1e8df] p-8 text-[#251319] shadow-2xl shadow-black/30 md:p-14">
                <p className="mb-10 text-xs font-semibold tracking-[0.3em] text-[#a35c6d] uppercase">
                  A letter from my heart
                </p>

                <h3 className="mb-8 font-serif text-3xl italic md:text-4xl">
                  My cutie pie,
                </h3>

                <div className="space-y-6 text-sm leading-8 text-[#66555a] md:text-base">
                  <p>
                    I honestly don't know how to put everything I feel into
                    words, but I want to try, because you deserve to hear
                    just how special you are to me.
                  </p>

                  <p>
                    It's incredible how someone I met unexpectedly could
                    become someone I think about so often. Somewhere between
                    our conversations, your little stories, your laughter
                    and the moments we've shared, you found a special place
                    in my heart.
                  </p>

                  <p>
                    I wish I could be right there beside you today, holding
                    you close, looking into your eyes and reminding you in
                    person how beautiful and precious you are to me. Until
                    that day comes, I hope these words make you feel even a
                    little of the warmth I wish I could give you.
                  </p>

                  <p>
                    I want to keep learning you, understanding you,
                    supporting you and making memories with you. I don't
                    know everything the future holds, but I know that
                    getting to know you is something I genuinely treasure.
                  </p>

                  <p>
                    On your birthday, I pray that life is gentle with you.
                    May you find happiness in the little things, strength
                    through difficult days, and countless reasons to smile.
                    May everything you've been quietly wishing for find its
                    way to you.
                  </p>

                  <p>
                    Thank you for being you, my love. Never forget that
                    someone out here is smiling because you exist.
                  </p>
                </div>

                <div className="mt-12 border-t border-[#a35c6d]/20 pt-8">
                  <p className="font-serif text-2xl italic text-[#a35c6d]">
                    All my love,
                  </p>
                  <p className="mt-3 text-xs font-semibold tracking-[0.3em] uppercase">
                    Yours, always
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default FinalSurprise;
