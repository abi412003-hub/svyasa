import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AlertCircle, FileText, Loader2, X, ZoomIn, ZoomOut } from "lucide-react";
import type { PDFDocumentProxy } from "pdfjs-dist";
import { openPdf } from "@/utils/pdf";
import PdfPage from "./PdfPage";

const ZOOMS = [1, 1.5, 2, 3];

interface PdfPreviewProps {
  title: string;
  url: string;
  onClose: () => void;
}

/** Shows a PDF in a window on the page, the same way on computers and phones. */
const PdfPreview = ({ title, url, onClose }: PdfPreviewProps) => {
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [ratio, setRatio] = useState(Math.SQRT2);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [zoom, setZoom] = useState(0);
  const [width, setWidth] = useState(0);
  const [scroller, setScroller] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    let closed = false;
    let close = () => {};
    setPdf(null);
    setFailed(false);
    openPdf(url)
      .then(async (task) => {
        close = () => void task.destroy();
        if (closed) return close();
        const doc = await task.promise;
        const { width: w, height: h } = (await doc.getPage(1)).getViewport({ scale: 1 });
        if (closed) return;
        setRatio(h / w);
        setPdf(doc);
      })
      .catch((error) => {
        if (closed) return;
        console.warn(`Could not open ${url}`, error);
        setFailed(true);
      });
    return () => {
      closed = true;
      close();
    };
  }, [url, attempt]);

  useEffect(() => {
    if (!scroller) return;
    const measure = () => setWidth(Math.min(scroller.clientWidth - 16, 900));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(scroller);
    return () => observer.disconnect();
  }, [scroller]);

  // Keep the same part of the document in view when its size changes
  const changeZoom = (next: number) => {
    const el = scroller;
    if (el) {
      const grow = ZOOMS[next] / ZOOMS[zoom];
      const top = (el.scrollTop + el.clientHeight / 2) * grow - el.clientHeight / 2;
      const left = (el.scrollLeft + el.clientWidth / 2) * grow - el.clientWidth / 2;
      requestAnimationFrame(() => requestAnimationFrame(() => el.scrollTo({ top, left, behavior: "instant" })));
    }
    setZoom(next);
  };

  const iconButton =
    "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-navy transition-colors hover:bg-primary/10 disabled:opacity-35 disabled:hover:bg-transparent";

  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[120] bg-navy-dark/80" />
        <Dialog.Content
          aria-describedby={undefined}
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            (e.currentTarget as HTMLElement).querySelector<HTMLElement>(".pdf-pages")?.focus();
          }}
          className="fixed inset-0 z-[121] m-auto flex h-[78vh] w-[92vw] max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl focus:outline-none"
        >
          <div className="flex shrink-0 items-center gap-1 border-b border-gold/40 py-1.5 pl-4 pr-1.5">
            <FileText className="mr-2 h-5 w-5 shrink-0 text-primary" aria-hidden />
            <div className="min-w-0 flex-1">
              <Dialog.Title className="line-clamp-3 text-sm font-semibold leading-tight text-navy md:text-base">{title}</Dialog.Title>
              {pdf && (
                <p className="text-xs text-muted-foreground">
                  {pdf.numPages} {pdf.numPages === 1 ? "page" : "pages"}
                </p>
              )}
            </div>
            <button type="button" aria-label="Zoom out" disabled={!pdf || zoom === 0} onClick={() => changeZoom(zoom - 1)} className={iconButton}>
              <ZoomOut className="h-5 w-5" aria-hidden />
            </button>
            <button type="button" aria-label="Zoom in" disabled={!pdf || zoom === ZOOMS.length - 1} onClick={() => changeZoom(zoom + 1)} className={iconButton}>
              <ZoomIn className="h-5 w-5" aria-hidden />
            </button>
            <Dialog.Close aria-label="Close preview" className={iconButton}>
              <X className="h-5 w-5" strokeWidth={2.5} aria-hidden />
            </Dialog.Close>
          </div>

          <div
            ref={setScroller}
            tabIndex={0}
            role="region"
            aria-label={`${title}, document pages`}
            className="pdf-pages min-h-0 flex-1 overflow-auto overscroll-contain bg-muted p-2 focus:outline-none"
          >
            {failed ? (
              <div role="alert" className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
                <AlertCircle className="h-10 w-10 text-primary" aria-hidden />
                <p className="text-navy">This document could not be opened. Please check your connection.</p>
                <button
                  type="button"
                  onClick={() => setAttempt((n) => n + 1)}
                  className="min-h-11 rounded-lg bg-primary px-5 text-sm font-semibold text-white hover:bg-primary/90"
                >
                  Try again
                </button>
              </div>
            ) : pdf && scroller && width > 0 ? (
              Array.from({ length: pdf.numPages }, (_, i) => (
                <PdfPage key={i} pdf={pdf} number={i + 1} width={Math.round(width * ZOOMS[zoom])} firstRatio={ratio} scroller={scroller} />
              ))
            ) : (
              <div role="status" className="flex h-full flex-col items-center justify-center gap-3 text-muted-foreground">
                <Loader2 className="h-9 w-9 animate-spin text-primary" aria-hidden />
                Opening document…
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default PdfPreview;
