import { motion } from "framer-motion";
import { ArrowRight, Phone, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const DIACTA = () => {
  const buttons = [
    {
      label: "Apply now for Prashanti Campus",
      href: "/apply/prashanti-campus#apply-form",
      primary: true,
    },
    {
      label: "Apply now for S-VYASA Global City Campus",
      href: "/apply/global-city-campus#apply-form",
      primary: true,
    },
    {
      label: "Contact International Affairs",
      href: "#contact",
      primary: false,
      icon: Phone,
    },
  ];

  return (
    <section className="relative py-20 overflow-hidden">
      <motion.div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary) / 0.8), hsl(var(--gold)))",
          backgroundSize: "200% 200%",
        }}
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      {/* Sparkle particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 1, 0.3],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            <Sparkles className="w-4 h-4 text-white/40" />
          </motion.div>
        ))}
      </div>

      {/* Lotus corner elements */}
      <motion.div
        initial={{ opacity: 0, rotate: -15 }}
        whileInView={{ opacity: 0.1, rotate: 0 }}
        viewport={{ once: true }}
        className="absolute top-0 left-0 w-32 h-32 bg-contain bg-no-repeat"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill='white' d='M50,10 Q70,30 50,50 Q30,30 50,10 M50,50 Q70,70 50,90 Q30,70 50,50 M10,50 Q30,30 50,50 Q30,70 10,50 M90,50 Q70,30 50,50 Q70,70 90,50'/%3E%3C/svg%3E")`,
        }}
      />
      <motion.div
        initial={{ opacity: 0, rotate: 15 }}
        whileInView={{ opacity: 0.1, rotate: 0 }}
        viewport={{ once: true }}
        className="absolute bottom-0 right-0 w-32 h-32 bg-contain bg-no-repeat"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill='white' d='M50,10 Q70,30 50,50 Q30,30 50,10 M50,50 Q70,70 50,90 Q30,70 50,50 M10,50 Q30,30 50,50 Q30,70 10,50 M90,50 Q70,30 50,50 Q70,70 90,50'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-display text-white text-center mb-10 text-shadow-lg"
        >
          Be a part of S-VYASA
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-4">
          {buttons.map((button, i) => (
            <motion.div
              key={button.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: i * 0.1,
                duration: 0.5,
                type: "spring",
                bounce: 0.4,
              }}
            >
              {button.primary ? (
                <Link
                  to={button.href}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-navy rounded-full font-semibold
                             hover:scale-105 hover:shadow-xl transition-all duration-300"
                >
                  {button.label}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                // Jumps to the enquiry form on this page
                <a
                  href={button.href}
                  onClick={(e) => {
                    const form = document.getElementById("contact");
                    if (!form) return;
                    e.preventDefault();
                    form.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white/20 backdrop-blur-sm text-white 
                             border-2 border-white/50 rounded-full font-semibold
                             hover:bg-white hover:text-navy hover:scale-105 hover:shadow-xl transition-all duration-300"
                >
                  {button.icon && <button.icon className="w-4 h-4" />}
                  {button.label}
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DIACTA;
