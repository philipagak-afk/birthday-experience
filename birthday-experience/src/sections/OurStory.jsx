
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
    <section className="relative overflow-hidden bg-[#160c10] px-6 py-32 text-[#f5eee9] md:px-16">

      <div className="mx-auto max-w-6xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <p className="mb-8 text-xs font-semibold tracking-[0.4em] text-[#d99aaa] uppercase">
            A story still unfolding
          </p>

          <h2 className="max-w-3xl font-serif text-5xl leading-[1.05] md:text-8xl">
            It started with
            <span className="italic text-[#d99aaa]"> a hello.</span>
          </h2>

          <p className="mt-8 max-w-md text-sm leading-8 text-white/50">
            Every meaningful connection has a beginning.
            Here's a little piece of ours.
          </p>
        </motion.div>

        <div className="relative">

          {/* Timeline line */}
          <div className="absolute left-[19px] top-0 h-full w-px bg-white/10 md:left-[50%]" />

          <div className="space-y-20">
            {moments.map((moment, index) => (
              <motion.div
                key={moment.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className={`relative grid gap-8 pl-16 md:grid-cols-2 md:gap-20 md:pl-0 ${
                  index % 2 === 0 ? "" : "md:[&>div:first-child]:order-2"
                }`}
              >

                {/* Timeline marker */}
                <div className="absolute left-[13px] top-1 h-3 w-3 rounded-full border border-[#d99aaa] bg-[#160c10] md:left-[calc(50%-6px)]" />

                <div className="flex flex-col justify-center">
                  <span className="mb-5 text-xs tracking-[0.3em] text-[#d99aaa]">
                    {moment.date}
                  </span>

                  <h3 className="font-serif text-3xl md:text-5xl">
                    {moment.title}
                  </h3>

                  <p className="mt-6 max-w-md text-sm leading-8 text-white/50">
                    {moment.description}
                  </p>
                </div>

                <div className="hidden items-center justify-center md:flex">
                  <span className="font-serif text-[9rem] text-white/[0.04]">
                    {moment.number}
                  </span>
                </div>

              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default OurStory;
