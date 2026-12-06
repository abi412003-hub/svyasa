import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { subNavTabs } from "./diaData";

/**
 * In-page navigation for the International Affairs page. Each tab scrolls to its
 * section, and the tab of the section in view is highlighted as the visitor scrolls.
 */
const DIANavigation = () => {
  const [active, setActive] = useState(subNavTabs[0].id);

  useEffect(() => {
    const sections = subNavTabs
      .map((tab) => document.getElementById(tab.id))
      .filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) {
          const top = visible.reduce((a, b) => (a.boundingClientRect.top < b.boundingClientRect.top ? a : b));
          setActive(top.target.id);
        }
      },
      // A section counts as "in view" while it crosses the upper part of the screen.
      { rootMargin: "-10% 0px -55% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const goTo = (id: string) => (e: React.MouseEvent) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    setActive(id);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(window.history.state, "", `#${id}`);
  };

  return (
    <nav
      aria-label="International Affairs sections"
      className="relative z-30 bg-white/95 backdrop-blur-md border-b border-border"
    >
      <div className="container mx-auto px-4">
        <div className="flex md:justify-center py-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="inline-flex bg-muted rounded-full p-1 gap-1 shrink-0">
            {subNavTabs.map((tab) => {
              const isActive = tab.id === active;
              return (
                <a
                  key={tab.id}
                  href={`#${tab.id}`}
                  onClick={goTo(tab.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative px-4 md:px-6 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-300 ${
                    isActive ? "text-white" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeDIATab"
                      className="absolute inset-0 bg-primary rounded-full"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default DIANavigation;
