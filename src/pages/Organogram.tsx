import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import OrgTree from "@/components/organogram/OrgTree";

const Organogram = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        {/* Background Image */}
        <motion.img
          src="https://spkbypslhjqvnvnujpwd.supabase.co/storage/v1/object/public/site-images/city-campus/campus/1771447208564-dglvlnveuq.jpg"
          alt="S-VYASA Campus"
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ scale: 1 }}
          animate={{ scale: 1.06 }}
          transition={{ duration: 14, ease: "linear" }}
        />
        {/* Dark overlay — solid centre to ensure text legibility */}
        <div className="absolute inset-0 bg-navy/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-navy/40" />
        {/* Content */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="text-center px-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.span
              className="inline-block px-4 py-1.5 bg-gold/20 backdrop-blur-sm text-gold-light text-sm font-medium rounded-full border border-gold/30 mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              University Structure
            </motion.span>
            <motion.h1
              className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4"
              style={{ textShadow: "0 2px 20px rgba(0,0,0,0.8)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Organogram
            </motion.h1>
            <motion.p
              className="text-white/85 text-lg md:text-xl max-w-2xl mx-auto"
              style={{ textShadow: "0 1px 10px rgba(0,0,0,0.7)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              The academic and administrative structure of S-VYASA Deemed to be University
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* The chart — drawn like the official PDF (Mandatory Disclosure › UGC › administration.pdf, p.2) */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <OrgTree />
        </div>
      </section>
    </Layout>
  );
};

export default Organogram;
