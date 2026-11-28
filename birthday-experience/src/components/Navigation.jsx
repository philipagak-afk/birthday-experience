
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const sections = [
  { id: "home", label: "Home" },
  { id: "message", label: "A Note" },
  { id: "story", label: "Our Story" },
  { id: "adore", label: "Things I Adore" },
  { id: "birthday", label: "Birthday Wish" },
  { id: "surprise", label: "Final Surprise" },
];

function Navigation() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;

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

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="fixed left-1/2 top-5 z-50 w-[calc(100%-32px)] max-w-fit -translate-x-1/2 rounded-full border border-white/10 bg-[#160c10]/85 p-2 shadow-2xl shadow-black/30 backdrop-blur-xl sm:top-7"
      aria-label="Main navigation"
    >
      <div className="flex items-center gap-1">
        {sections.map((section) => {
          const isActive = activeSection === section.id;

          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={() => setActiveSection(section.id)}
              className={`relative whitespace-nowrap rounded-full px-3 py-2 text-[9px] font-semibold tracking-wide transition-colors duration-300 sm:px-4 sm:text-[10px] ${
                isActive
                  ? "text-[#160c10]"
                  : "text-white/55 hover:text-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="active-navigation"
                  className="absolute inset-0 rounded-full bg-[#d99aaa]"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}

              <span className="relative z-10">{section.label}</span>
            </a>
          );
        })}
      </div>
    </motion.nav>
  );
}

export default Navigation;
