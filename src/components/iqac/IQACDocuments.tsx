import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Eye, FileText, Star } from "lucide-react";
import { naacDocuments, calendarDocuments, IQACDocument } from "./iqacData";
import PdfPreview from "./PdfPreview";

interface DocumentCardProps {
  doc: IQACDocument;
  index: number;
  isInView: boolean;
  onPreview: (doc: IQACDocument) => void;
}

const DocumentCard = ({ doc, index, isInView, onPreview }: DocumentCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className={`group relative bg-white rounded-xl p-5 shadow-md border-l-4 transition-all duration-300 hover:shadow-xl ${
        doc.isFeatured ? "border-gold" : "border-primary"
      }`}
    >
      {/* Featured shimmer */}
      {doc.isFeatured && (
        <motion.div
          className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-gold/10 to-transparent"
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
        />
      )}

      {/* NAAC Badge */}
      {doc.isFeatured && (
        <div className="absolute -top-2 -right-2 flex items-center gap-1 px-2 py-1 bg-gold text-navy text-xs font-semibold rounded-full shadow-md">
          <Star className="w-3 h-3 fill-current" />
          NAAC Accredited
        </div>
      )}

      {/* Latest Badge */}
      {doc.isLatest && (
        <div className="absolute -top-2 -right-2 flex items-center gap-1 px-2 py-1 bg-primary text-white text-xs font-semibold rounded-full shadow-md">
          <motion.span
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-white rounded-full"
          />
          Current
        </div>
      )}

      <div className="relative flex items-center gap-4">
        {/* PDF Icon */}
        <motion.div
          initial={{ rotateY: 0 }}
          whileHover={{ rotateY: 180 }}
          transition={{ duration: 0.4 }}
          className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center ${
            doc.isFeatured ? "bg-gold/10 text-gold" : "bg-primary/10 text-primary"
          }`}
        >
          <FileText className="w-6 h-6" />
        </motion.div>

        <h3 className="min-w-0 flex-1 font-medium leading-snug text-navy transition-colors group-hover:text-primary">{doc.title}</h3>

        <button
          type="button"
          onClick={() => onPreview(doc)}
          aria-label={`Preview ${doc.title}`}
          title="Preview"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors duration-300 hover:bg-primary hover:text-white"
        >
          <Eye className="h-5 w-5" aria-hidden />
        </button>
      </div>
    </motion.div>
  );
};

const IQACDocuments = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [preview, setPreview] = useState<IQACDocument | null>(null);

  return (
    <section ref={ref} className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-display text-navy mb-3">IQAC Documents & Reports</h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full" />
        </motion.div>

        {/* NAAC Accreditation & Criteria Section */}
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="h-px flex-1 bg-border" />
            <h3 className="text-lg font-semibold text-navy flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full" />
              NAAC Accreditation & Criteria
            </h3>
            <div className="h-px flex-1 bg-border" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {naacDocuments.map((doc, i) => (
              <DocumentCard key={doc.id} doc={doc} index={i} isInView={isInView} onPreview={setPreview} />
            ))}
          </div>
        </div>

        {/* Academic Calendars Section */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="h-px flex-1 bg-border" />
            <h3 className="text-lg font-semibold text-navy flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full" />
              Academic Calendars
            </h3>
            <div className="h-px flex-1 bg-border" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {calendarDocuments.map((doc, i) => (
              <DocumentCard key={doc.id} doc={doc} index={naacDocuments.length + i} isInView={isInView} onPreview={setPreview} />
            ))}
          </div>
        </div>
      </div>

      {preview && <PdfPreview title={preview.title} url={preview.pdfUrl} onClose={() => setPreview(null)} />}
    </section>
  );
};

export default IQACDocuments;
