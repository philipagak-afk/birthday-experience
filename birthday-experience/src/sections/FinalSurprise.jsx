
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, MailOpen, ArrowDown } from "lucide-react";

function FinalSurprise() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section 
    id="surprise"
    className="relative min-h-screen w-full overflow-hidden bg-[#160c10] px-6 py-28 text-[#f5eee9] sm:px-10 md:px-16 md:py-36 lg:px-24 lg:py-40 xl:px-32">

      {/* Background atmosphere */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-[#8e354d]/10 blur-[150px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-[#8e354d]/10 blur-[150px]" />

      <div className="relative mx-auto w-full max-w-[1600px]">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 border-b border-white/10 pb-8 lg:mb-28"
        >
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold tracking-[0.4em] text-[#d99aaa] uppercase md:text-xs">
              The final surprise
            </p>

            <span className="text-[10px] tracking-[0.3em] text-white/35 uppercase">
              06 / 06
            </span>
          </div>
        </motion.div>

        {/* Main layout */}
        <div className="grid items-start gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24 xl:gap-36">

          {/* Left: Invitation */}
          <div className="lg:sticky lg:top-24">
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
            >
              <p className="mb-8 text-xs font-semibold tracking-[0.35em] text-[#d99aaa] uppercase">
                Before you go...
              </p>

              <h2 className="font-serif text-[clamp(3.5rem,6vw,6.5rem)] leading-[0.98] tracking-[-0.04em]">
                I saved one
                <br />
                more thing
                <br />
                <span className="italic text-[#d99aaa]">
                  for you.
                </span>
              </h2>

              <p className="mt-10 max-w-md text-sm font-medium leading-8 text-white/55 md:text-base">
                There are some things that are easier to feel than
                to explain. But I wanted to try putting a few of
                them into words for you.
              </p>

              {/* Letter button */}
              <motion.button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="group relative mt-14 flex w-full max-w-md items-center justify-between border border-[#d99aaa]/30 bg-[#29151d] p-7 text-left shadow-2xl shadow-black/30 transition-all duration-500 hover:border-[#d99aaa]/70 hover:bg-[#321a24] sm:p-9"
              >
                <div className="absolute inset-2 border border-white/[0.07]" />

                <div className="relative z-10 flex items-center gap-6">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#d99aaa]/40 text-[#d99aaa]">
                    {isOpen ? (
                      <MailOpen size={23} />
                    ) : (
                      <Heart size={23} />
                    )}
                  </div>

                  <div>
                    <span className="block font-serif text-2xl italic sm:text-3xl">
                      {isOpen ? "With all my heart" : "A letter for you"}
                    </span>

                    <span className="mt-2 block text-[9px] font-semibold tracking-[0.25em] text-white/40 uppercase">
                      {isOpen ? "Close your letter" : "Open your surprise"}
                    </span>
                  </div>
                </div>

                <ArrowDown
                  size={19}
                  className={`relative z-10 shrink-0 text-[#d99aaa] transition-transform duration-500 ${
                    isOpen ? "rotate-180" : "group-hover:translate-y-1"
                  }`}
                />
              </motion.button>

              <p className="mt-8 text-[10px] font-semibold tracking-[0.3em] text-white/30 uppercase">
                Written especially for you
              </p>
            </motion.div>
          </div>

          {/* Right: Revealed letter */}
          <div className="min-w-0">
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="letter"
                  initial={{ opacity: 0, y: 35 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.7 }}
                  className="w-full"
                >
                  <div className="relative border border-[#d99aaa]/20 bg-[#f1e8df] p-7 text-[#251319] shadow-2xl shadow-black/30 sm:p-10 md:p-14 lg:p-16 xl:p-20">

                    <div className="mb-12 flex items-center justify-between border-b border-[#a35c6d]/20 pb-7">
                      <p className="text-[10px] font-semibold tracking-[0.3em] text-[#a35c6d] uppercase">
                        A letter from my heart
                      </p>

                      <Heart size={17} className="text-[#a35c6d]" />
                    </div>

                    <h3 className="mb-10 font-serif text-4xl italic sm:text-5xl">
                      My cutie pie,
                    </h3>

                    <div className="space-y-7 text-sm font-medium leading-8 text-[#66555a] sm:text-base sm:leading-9 lg:text-lg">

                      <p>
                        I honestly don't know if words will ever be
                        enough to express how special you have become
                        to me, but today I wanted to make the effort.
                        You deserve to be reminded of how appreciated
                        you are.
                      </p>

                      <p>
                        It's amazing how someone can come into your
                        life so unexpectedly and slowly become someone
                        you look forward to hearing from every day.
                        Somewhere between our conversations, your
                        little stories, your laughter and all the
                        moments we've shared, you found a special
                        place in my heart.
                      </p>

                      <p>
                        I wish I could be beside you today, holding
                        you close, looking into your eyes and telling
                        you just how beautiful and precious you are
                        to me. Until I get that chance, I hope this
                        little surprise makes you feel some of the
                        warmth and affection I wish I could give
                        you in person.
                      </p>

                      <p>
                        I want to keep learning you, understanding
                        you, supporting you and discovering all the
                        little things that make you who you are.
                        I don't know every detail of what tomorrow
                        holds, but I genuinely treasure what we're
                        building and I'm excited about the memories
                        still ahead of us.
                      </p>

                      <p>
                        On your birthday, I pray that life is gentle
                        with you. May you find happiness in the
                        smallest things, strength on the difficult
                        days, peace in your heart and countless
                        reasons to smile. May the things you've
                        quietly wished for find their way to you.
                      </p>

                      <p>
                        And please, never forget how deserving you
                        are of love, kindness, patience and every
                        beautiful thing life has to offer.
                      </p>

                      <p>
                        Thank you for being you, my love. I'm
                        genuinely glad our paths crossed, and I
                        hope this is just the beginning of many
                        beautiful memories.
                      </p>
                    </div>

                    {/* Signature */}
                    <div className="mt-14 border-t border-[#a35c6d]/20 pt-9">
                      <p className="font-serif text-3xl italic text-[#a35c6d] sm:text-4xl">
                        All my love,
                      </p>

                      <p className="mt-4 text-xs font-semibold tracking-[0.3em] uppercase">
                        Philip
                      </p>
                    </div>

                    <div className="mt-12 flex items-center justify-between border-t border-[#a35c6d]/15 pt-6">
                      <span className="text-[9px] tracking-[0.25em] text-[#a35c6d]/70 uppercase">
                        Made with love
                      </span>

                      <span className="font-serif text-lg italic text-[#a35c6d]">
                        Just for you.
                      </span>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="closed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="hidden min-h-[600px] items-center justify-center border border-white/10 bg-white/[0.015] lg:flex"
                >
                  <div className="max-w-sm px-10 text-center">
                    <Heart
                      size={34}
                      strokeWidth={1}
                      className="mx-auto mb-8 text-[#d99aaa]/60"
                    />

                    <p className="font-serif text-3xl italic leading-relaxed text-white/45">
                      Some words are worth taking your time to read.
                    </p>

                    <div className="mx-auto mt-10 h-px w-16 bg-[#d99aaa]/40" />

                    <p className="mt-8 text-[10px] font-semibold tracking-[0.3em] text-white/30 uppercase">
                      Your letter is waiting
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Closing footer */}
        <div className="mt-24 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between lg:mt-36">
          <span className="text-[10px] font-semibold tracking-[0.3em] text-white/35 uppercase">
            The beginning of something beautiful
          </span>

          <span className="font-serif text-xl italic text-[#d99aaa]">
            Happy Birthday, once again.
          </span>
        </div>
      </div>
    </section>
  );
}

export default FinalSurprise;
