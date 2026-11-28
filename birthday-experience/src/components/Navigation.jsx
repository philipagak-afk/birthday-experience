
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const sections = [
  { id: "home", label: "Home" },
  { id: "message", label: "A Note" },
  { id: "story", label: "Our Story" },
  { id: "adore", label: "Things I Adore" },
  { id: "birthday", label: "Birthday Wish" },
  { id: "surprise", label: "Surprise" },
];

function Navigation() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.4;
      let current = "home";

      sections.forEach((section) => {
        const element = document.getElementById(section.id);

        if (element && marker >= element.offsetTop) {
          current = section.id;
        }
      });

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="fixed left-1/2 top-5 z-50 w-[calc(100%-24px)] max-w-[1050px] -translate-x-1/2 sm:top-7"
      aria-label="Main navigation"
    >
      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#160c10]/90 p-2.5 shadow-2xl shadow-black/40 backdrop-blur-2xl sm:gap-5 sm:rounded-full sm:px-5 sm:py-3">

        {/* Brand */}
        <a
          href="#home"
          onClick={() => setActiveSection("home")}
          className="flex shrink-0 items-center gap-2.5 pl-2"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d99aaa]/40 font-serif text-sm italic text-[#d99aaa]">
            P
          </span>

          <span className="hidden text-[10px] font-semibold tracking-[0.2em] text-white/80 uppercase sm:block">
            A special day
          </span>
        </a>

        {/* Divider */}
        <div className="h-8 w-px shrink-0 bg-white/15" />

        {/* Navigation links */}
        <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto scrollbar-none sm:justify-between sm:gap-2">
          {sections.map((section, index) => {
            const isActive = activeSection === section.id;

            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={() => setActiveSection(section.id)}
                className={`relative flex shrink-0 items-center justify-center rounded-full px-3 py-3 text-[9px] font-semibold tracking-wide transition-colors duration-300 sm:px-4 sm:text-[10px] ${
                  isActive
                    ? "text-[#160c10]"
                    : "text-white/55 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-navigation"
                    className="absolute inset-0 rounded-full bg-[#d99aaa]"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}

                <span className="relative z-10">{section.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
}

export default Navigation;
