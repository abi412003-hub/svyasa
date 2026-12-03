import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";

/** Phones refuse to draw canvases larger than about 16 million pixels. */
const MAX_PIXELS = 12_000_000;

interface PageLink {
  url: string;
  left: string;
  top: string;
  width: string;
  height: string;
}

interface PdfPageProps {
  pdf: PDFDocumentProxy;
  number: number;
  width: number;
  /** Height / width of page 1, used until this page's own size is known. */
  firstRatio: number;
  scroller: HTMLElement;
}

/** One page, drawn only while it is near the visible area so long documents stay light on memory. */
const PdfPage = ({ pdf, number, width, firstRatio, scroller }: PdfPageProps) => {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [near, setNear] = useState(false);
  const [drawn, setDrawn] = useState(false);
  const [ratio, setRatio] = useState(firstRatio);
  const [links, setLinks] = useState<PageLink[]>([]);
  const [text, setText] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), {
      root: scroller,
      rootMargin: "100% 0px",
    });
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, [scroller]);

  useEffect(() => {
    if (!near) return;
    let stopped = false;
    let task: RenderTask | undefined;
    (async () => {
      const page = await pdf.getPage(number);
      const base = page.getViewport({ scale: 1 });
      const el = canvas.current;
      if (stopped || !el) return;
      setRatio(base.height / base.width);

      const fit = width / base.width;
      const sharp = Math.min(window.devicePixelRatio || 1, 2);
      const scale = Math.min(fit * sharp, Math.sqrt(MAX_PIXELS / (base.width * base.height)));
      const viewport = page.getViewport({ scale });
      el.width = Math.floor(viewport.width);
      el.height = Math.floor(viewport.height);
      task = page.render({ canvasContext: el.getContext("2d")!, viewport });
      await task.promise;
      if (stopped) return;
      setDrawn(true);

      const [annotations, content] = await Promise.all([page.getAnnotations(), page.getTextContent()]);
      if (stopped) return;
      setText(content.items.map((item) => ("str" in item ? item.str : "")).join(" "));
      setLinks(
        annotations
          .filter((a) => a.subtype === "Link" && a.url)
          .map((a) => {
            const [x1, y1, x2, y2] = base.convertToViewportRectangle(a.rect);
            return {
              url: a.url,
              left: `${(Math.min(x1, x2) / base.width) * 100}%`,
              top: `${(Math.min(y1, y2) / base.height) * 100}%`,
              width: `${(Math.abs(x2 - x1) / base.width) * 100}%`,
              height: `${(Math.abs(y2 - y1) / base.height) * 100}%`,
            };
          }),
      );
    })().catch((error) => {
      if (!stopped) console.warn(`Could not draw page ${number}`, error);
    });
    return () => {
      stopped = true;
      task?.cancel();
      setDrawn(false);
    };
  }, [near, pdf, number, width]);

  return (
    <div
      ref={box}
      data-page={number}
      data-drawn={drawn || undefined}
      className="relative mx-auto mb-2 bg-white shadow-md last:mb-0"
      style={{ width, height: Math.round(width * ratio) }}
    >
      {near && (
        <>
          <canvas ref={canvas} role="img" aria-label={`Page ${number}`} className="block h-full w-full" />
          <p className="sr-only">{text}</p>
          {links.map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.url}
              className="absolute hover:bg-primary/10"
              style={{ left: link.left, top: link.top, width: link.width, height: link.height }}
            />
          ))}
        </>
      )}
    </div>
  );
};

export default PdfPage;
