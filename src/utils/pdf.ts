import type { PDFWorker } from "pdfjs-dist";

let worker: PDFWorker | undefined;

/** Starts opening a PDF. The viewer library is only downloaded the first time this is called. */
export const openPdf = async (url: string) => {
  // The "legacy" build also runs on older phones
  const [pdfjs, { default: PdfWorker }] = await Promise.all([
    import("pdfjs-dist/legacy/build/pdf.min.mjs"),
    import("pdfjs-dist/legacy/build/pdf.worker.min.mjs?worker"),
  ]);
  worker ??= new pdfjs.PDFWorker({ port: new PdfWorker() });
  return pdfjs.getDocument({ url, worker });
};
