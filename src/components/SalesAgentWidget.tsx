import { useState, useCallback, useRef } from "react";
import { useConversation } from "@elevenlabs/react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff, X, Volume2, Loader2 } from "lucide-react";
import prashanthiAvatar from "@/assets/prashanthi-avatar.svg";
import {
  PrashanthiAvatar,
  PrashanthiDesktopTrigger,
  PrashanthiMobileTrigger,
  PRASHANTHI_DESKTOP_TRIGGER_CLASS,
  PRASHANTHI_MOBILE_TRIGGER_CLASS,
} from "@/components/PrashanthiAvatar";

const AGENT_ID = "agent_6601khwa75qfe8rvmec6t7pavc1a";
const UNAVAILABLE_NOTICE = "Prashanthi is unavailable right now. Please call or WhatsApp us instead.";

interface SalesAgentWidgetProps {
  mobile?: boolean;
  /** Open the conversation panel straight away (used when the widget is loaded on demand). */
  defaultOpen?: boolean;
}

const SalesAgentWidget = ({ mobile = false, defaultOpen = false }: SalesAgentWidgetProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [isConnecting, setIsConnecting] = useState(false);
  // Why the last call failed or ended early, shown to the visitor instead of failing silently.
  const [notice, setNotice] = useState<string | null>(null);
  const connectedAt = useRef(0);

  const conversation = useConversation({
    onConnect: () => {
      connectedAt.current = Date.now();
      setIsConnecting(false);
      setNotice(null);
    },
    onDisconnect: (details) => {
      setIsConnecting(false);
      const secondsLive = connectedAt.current ? (Date.now() - connectedAt.current) / 1000 : 0;
      if (details.reason === "user") return;
      console.warn("Prashanthi disconnected:", details.reason, details.closeCode, details.closeReason, `${secondsLive.toFixed(1)}s`);
      // ElevenLabs closes with 3000 "...not available" when the agent or its account cannot take
      // calls. Over WebRTC that code is not passed on, so an agent hang-up within seconds of
      // connecting means the same thing. A later agent hang-up is a normal goodbye.
      if (details.closeCode === 3000 || /not available/i.test(details.closeReason ?? "") || secondsLive < 6) {
        setNotice(UNAVAILABLE_NOTICE);
      } else if (details.reason === "error") {
        setNotice("The call dropped. Please try again in a moment.");
      }
    },
    onError: (error) => {
      console.error("Agent error:", error);
      setIsConnecting(false);
    },
  });

  const startConversation = useCallback(async () => {
    setIsConnecting(true);
    setNotice(null);
    connectedAt.current = 0;
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (error) {
      console.error("Microphone unavailable:", error);
      setNotice("Please allow microphone access in your browser, then tap Start Voice Chat again.");
      setIsConnecting(false);
      return;
    }
    try {
      await conversation.startSession({
        agentId: AGENT_ID,
        connectionType: "webrtc",
      });
    } catch (error) {
      console.error("Failed to start conversation:", error);
      setNotice(UNAVAILABLE_NOTICE);
      setIsConnecting(false);
    }
  }, [conversation]);

  const stopConversation = useCallback(async () => {
    await conversation.endSession();
  }, [conversation]);

  const handleClose = async () => {
    if (conversation.status === "connected") {
      await conversation.endSession();
    }
    setIsOpen(false);
  };

  const isConnected = conversation.status === "connected";

  return (
    <>
      {/* Floating trigger button */}
      {mobile ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Talk to Prashanthi, our voice assistant"
          className={PRASHANTHI_MOBILE_TRIGGER_CLASS}
        >
          <PrashanthiMobileTrigger live={isConnected} />
        </button>
      ) : (
        <motion.button
          type="button"
          onClick={() => setIsOpen(true)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className={PRASHANTHI_DESKTOP_TRIGGER_CLASS}
          aria-label="Talk to Prashanthi"
        >
          <PrashanthiDesktopTrigger live={isConnected} />
        </motion.button>
      )}

      {/* Conversation panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className={
              mobile
                ? "fixed bottom-20 left-4 right-4 z-50 bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
                : "fixed bottom-44 right-8 z-50 w-80 bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
            }
          >
            {/* Header */}
            <div className="bg-violet-600 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <PrashanthiAvatar className="w-9 h-9" live={isConnected} />
                <div>
                  <p className="text-white font-semibold text-sm">Prashanthi</p>
                  <p className="text-violet-200 text-xs">
                    {isConnected ? (
                      <span className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-green-400 rounded-full inline-block animate-pulse" />
                        Live
                      </span>
                    ) : "AI-powered voice assistant"}
                  </p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="text-white/70 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 flex flex-col items-center gap-4">
              {/* Visualizer / Status */}
              <div className="w-24 h-24 rounded-full bg-violet-50 dark:bg-violet-950 flex items-center justify-center relative">
                {isConnected && conversation.isSpeaking ? (
                  <motion.div
                    className="absolute inset-0 rounded-full border-4 border-violet-400"
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                  />
                ) : isConnected ? (
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-violet-300"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                ) : null}
                <div className="w-16 h-16 rounded-full bg-violet-100 dark:bg-violet-900 flex items-center justify-center">
                  {isConnected ? (
                    conversation.isSpeaking ? (
                      <Volume2 className="w-7 h-7 text-violet-600" />
                    ) : (
                      <Mic className="w-7 h-7 text-violet-600" />
                    )
                  ) : (
                    <img src={prashanthiAvatar} alt="" aria-hidden className="w-16 h-16 rounded-full" />
                  )}
                </div>
              </div>

              {/* Status text */}
              <div className="text-center">
                {isConnected ? (
                  <>
                    <p className="font-semibold text-foreground text-sm">
                      {conversation.isSpeaking ? "Agent is speaking..." : "Listening to you..."}
                    </p>
                    <p className="text-muted-foreground text-xs mt-1">
                      Speak naturally — ask about programs, admissions, or campus life
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-semibold text-foreground text-sm">Ask about SVYASA</p>
                    <p className="text-muted-foreground text-xs mt-1">
                      Programs · Admissions · Campus life · Yoga research
                    </p>
                  </>
                )}
              </div>

              {/* Action button */}
              {isConnected ? (
                <motion.button
                  onClick={stopConversation}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-5 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-full font-medium text-sm transition-colors"
                >
                  <MicOff className="w-4 h-4" />
                  End Conversation
                </motion.button>
              ) : (
                <motion.button
                  onClick={startConversation}
                  disabled={isConnecting}
                  whileHover={{ scale: isConnecting ? 1 : 1.05 }}
                  whileTap={{ scale: isConnecting ? 1 : 0.95 }}
                  className="flex items-center gap-2 px-5 py-2.5 bg-violet-600 hover:bg-violet-700 disabled:opacity-70 disabled:cursor-not-allowed text-white rounded-full font-medium text-sm transition-colors"
                >
                  {isConnecting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Connecting...
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4" />
                      Start Voice Chat
                    </>
                  )}
                </motion.button>
              )}

              {notice && !isConnected ? (
                <div role="alert" className="w-full rounded-xl bg-amber-50 border border-amber-200 px-3 py-2.5 text-center">
                  <p className="text-amber-900 text-xs leading-relaxed">{notice}</p>
                  {notice === UNAVAILABLE_NOTICE && (
                    <div className="mt-2 flex justify-center gap-2">
                      <a href="tel:+919070907066" className="px-3 py-1 rounded-full bg-secondary text-white text-xs font-medium">
                        Call
                      </a>
                      <a
                        href="https://wa.me/919070907066"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1 rounded-full bg-[#25D366] text-white text-xs font-medium"
                      >
                        WhatsApp
                      </a>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-muted-foreground text-xs text-center">
                  🎙️ Microphone access required
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SalesAgentWidget;
