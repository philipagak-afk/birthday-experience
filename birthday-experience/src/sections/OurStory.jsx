
import { motion } from "framer-motion";

const moments = [
  {
    number: "01",
    title: "A random beginning",
    description:
      "Two people, one unexpected meeting online, and a conversation neither of us knew would become something meaningful.",
    date: "THE BEGINNING",
  },
  {
    number: "02",
    title: "Getting to know you",
    description:
      "The conversations became something to look forward to. Slowly, the little things started meaning a lot.",
    date: "SOMETIME AFTER",
  },
  {
    number: "03",
    title: "Something different",
    description:
      "Somewhere along the way, you became more than just someone I happened to meet online.",
    date: "A NEW CHAPTER",
  },
  {
    number: "04",
    title: "More memories ahead",
    description:
      "There is still so much to discover, so much to experience, and hopefully many beautiful moments still waiting for us.",
    date: "THE STORY CONTINUES",
  },
];

function OurStory() {
  return (
    <section 
    id="story"
    className="relative w-full overflow-hidden bg-[#160c10] px-6 py-24 text-[#f5eee9] sm:px-10 md:px-16 md:py-32 lg:px-24 lg:py-40 xl:px-32">
      <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-[#8e354d]/10 blur-[150px]" />

      <div className="relative mx-auto w-full max-w-[1600px]">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24 grid gap-8 lg:mb-36 lg:grid-cols-[1.3fr_0.7fr] lg:items-end"
        >
          <div>
            <p className="mb-8 text-xs font-semibold tracking-[0.4em] text-[#d99aaa] uppercase">
              A story still unfolding
            </p>

            <h2 className="font-serif text-5xl leading-[1.05] sm:text-6xl md:text-8xl lg:text-[clamp(5rem,8vw,9rem)]">
              It started with
              <br />
              <span className="italic text-[#d99aaa]">
                a hello.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-8 text-white/55 lg:justify-self-end lg:text-base">
            Every meaningful connection has a beginning.
            Here's a little piece of ours, and hopefully just
            the beginning of many more memories.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">

          {/* Desktop timeline line */}
          <div className="absolute bottom-0 left-0 top-0 hidden w-px bg-white/10 lg:block" />

          <div className="space-y-16 lg:space-y-0">
            {moments.map((moment, index) => (
              <motion.div
                key={moment.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8 }}
                className="relative grid gap-8 border-b border-white/10 pb-12 last:border-0 sm:pb-16 lg:min-h-[300px] lg:grid-cols-[100px_1fr_0.8fr] lg:items-center lg:gap-16 lg:border-b lg:py-16 lg:pl-10"
              >
                {/* Marker */}
                <div className="absolute -left-[5px] top-0 hidden h-[11px] w-[11px] rounded-full border border-[#d99aaa] bg-[#160c10] lg:block" />

                {/* Number */}
                <span className="font-serif text-5xl text-[#d99aaa]/40 lg:text-6xl">
                  {moment.number}
                </span>

                {/* Title */}
                <div>
                  <span className="mb-5 block text-[10px] font-semibold tracking-[0.35em] text-[#d99aaa] uppercase">
                    {moment.date}
                  </span>

                  <h3 className="max-w-xl font-serif text-3xl leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
                    {moment.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="max-w-md text-sm leading-8 text-white/55 sm:text-base lg:justify-self-end">
                  {moment.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Closing detail */}
        <div className="mt-16 flex items-center justify-between border-t border-white/10 pt-8">
          <span className="text-[10px] tracking-[0.3em] text-white/40 uppercase">
            Still unfolding
          </span>

          <span className="font-serif text-xl italic text-[#d99aaa]">
            To be continued...
          </span>
        </div>
      </div>
    </section>
  );
}

export default OurStory;
