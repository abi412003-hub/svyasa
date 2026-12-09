import { useState, useEffect, lazy, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, ArrowUp, ArrowRight, X, ChevronUp } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import {
  PrashanthiDesktopTrigger,
  PrashanthiMobileTrigger,
  PRASHANTHI_DESKTOP_TRIGGER_CLASS,
  PRASHANTHI_MOBILE_TRIGGER_CLASS,
} from "@/components/PrashanthiAvatar";
// The voice agent SDK is heavy: it loads only when someone taps Prashanthi.
const SalesAgentWidget = lazy(() => import("@/components/SalesAgentWidget"));
import { Link, useLocation } from "react-router-dom";
import { getApplyPathForRoute } from "@/lib/applyLink";

const FloatingActions = () => {
  const { pathname } = useLocation();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showPhoneTooltip, setShowPhoneTooltip] = useState(false);
  const [expanded, setExpanded] = useState(false);
  // Desktop and mobile each load their own Prashanthi on first tap (only one is ever on screen).
  const [agentRequested, setAgentRequested] = useState(false);
  const [desktopAgentRequested, setDesktopAgentRequested] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Desktop vertical stack. Rendered as a plain call (not <Component />) so a re-render,
  // e.g. on scroll, never remounts Prashanthi mid-conversation.
  const desktopFloatingButtons = () => (
    <div className="hidden md:flex fixed bottom-8 right-8 flex-col items-end gap-3 z-40">

      {/* Expandable actions — shown only when expanded */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            className="flex flex-col gap-3"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            {/* Back to top */}
            <AnimatePresence>
              {showBackToTop && (
                <motion.button
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  onClick={scrollToTop}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 bg-gold text-accent-foreground rounded-full shadow-large flex items-center justify-center hover:bg-gold/90 transition-colors"
                >
                  <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <ArrowUp className="w-5 h-5" />
                  </motion.div>
                </motion.button>
              )}
            </AnimatePresence>

            {/* WhatsApp */}
            <motion.a
              href="https://wa.me/919070907066"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Chat on WhatsApp"
              className="w-12 h-12 bg-[#25D366] text-white rounded-full shadow-large flex items-center justify-center hover:bg-[#1fb757] transition-colors"
            >
              <WhatsAppIcon className="w-6 h-6" />
            </motion.a>

            {/* Email */}
            <motion.a
              href="mailto:info@svyasa.edu.in"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-12 h-12 bg-primary text-primary-foreground rounded-full shadow-large flex items-center justify-center hover:bg-primary/90 transition-colors"
            >
              <Mail className="w-5 h-5" />
            </motion.a>

            {/* Phone with tooltip */}
            <div className="relative">
              <motion.button
                onClick={() => setShowPhoneTooltip(!showPhoneTooltip)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-12 h-12 bg-secondary text-secondary-foreground rounded-full shadow-large flex items-center justify-center hover:bg-secondary/90 transition-colors"
              >
                <Phone className="w-5 h-5" />
              </motion.button>

              <AnimatePresence>
                {showPhoneTooltip && (
                  <motion.div
                    initial={{ opacity: 0, x: 20, scale: 0.9 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 20, scale: 0.9 }}
                    className="absolute right-full mr-3 bottom-0 bg-card rounded-xl shadow-large p-4 min-w-[220px]"
                  >
                    <button
                      onClick={() => setShowPhoneTooltip(false)}
                      className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
                    >
                      <X size={14} />
                    </button>
                    <h4 className="font-semibold text-foreground mb-3">Call Us</h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <p className="text-muted-foreground text-xs">Prashanti Campus</p>
                        <a href="tel:+918762996815" className="text-primary hover:underline">
                          +91 8762996815
                        </a>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-xs">Global City Campus</p>
                        <a href="tel:+919070907066" className="text-primary hover:underline">
                          +91 9070907066
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Prashanthi — always visible */}
      {desktopAgentRequested ? (
        <Suspense
          fallback={
            <span className={PRASHANTHI_DESKTOP_TRIGGER_CLASS}>
              <PrashanthiDesktopTrigger />
            </span>
          }
        >
          <SalesAgentWidget defaultOpen />
        </Suspense>
      ) : (
        // Lightweight stand-in: the voice SDK downloads only when someone clicks it.
        <motion.button
          type="button"
          onClick={() => setDesktopAgentRequested(true)}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1, type: "spring", stiffness: 260, damping: 24 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className={PRASHANTHI_DESKTOP_TRIGGER_CLASS}
          aria-label="Talk to Prashanthi"
        >
          <PrashanthiDesktopTrigger />
        </motion.button>
      )}

      {/* Toggle button — always visible */}
      <motion.button
        onClick={() => { setExpanded(!expanded); if (expanded) setShowPhoneTooltip(false); }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-12 h-12 bg-secondary text-secondary-foreground rounded-full shadow-large flex items-center justify-center hover:bg-secondary/90 transition-colors"
        title={expanded ? "Close" : "Quick actions"}
        aria-label={expanded ? "Close quick actions" : "Quick actions"}
        aria-expanded={expanded}
      >
        <motion.div
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {expanded ? <X className="w-5 h-5" /> : <ChevronUp className="w-5 h-5" />}
        </motion.div>
      </motion.button>
    </div>
  );

  // Mobile fixed bottom bar
  const mobileFloatingBar = () => (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-large z-40"
    >
      <div className="flex items-center justify-between gap-3 px-4 py-1.5">
        <Link
          to={getApplyPathForRoute(pathname)}
          className="inline-flex items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline active:underline"
        >
          Apply Now
          <ArrowRight className="w-3.5 h-3.5" aria-hidden />
        </Link>

        <div className="flex items-center gap-3">
          <motion.a
            href="tel:+919070907066"
            aria-label="Call us"
            title="Call us"
            whileTap={{ scale: 0.92 }}
            className="w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center shadow-sm"
          >
            <Phone className="w-[18px] h-[18px]" aria-hidden />
          </motion.a>
          <motion.a
            href="https://wa.me/919070907066"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            title="Chat on WhatsApp"
            whileTap={{ scale: 0.92 }}
            className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-sm"
          >
            <WhatsAppIcon className="w-[22px] h-[22px]" />
          </motion.a>
          {agentRequested ? (
            <Suspense
              fallback={
                <span className={PRASHANTHI_MOBILE_TRIGGER_CLASS}>
                  <PrashanthiMobileTrigger />
                </span>
              }
            >
              <SalesAgentWidget mobile defaultOpen />
            </Suspense>
          ) : (
            // Lightweight stand-in: the voice SDK downloads only when someone taps it.
            <button
              type="button"
              onClick={() => setAgentRequested(true)}
              aria-label="Talk to Prashanthi, our voice assistant"
              className={PRASHANTHI_MOBILE_TRIGGER_CLASS}
            >
              <PrashanthiMobileTrigger />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );

  return (
    <>
      {desktopFloatingButtons()}
      {mobileFloatingBar()}
    </>
  );
};

export default FloatingActions;
