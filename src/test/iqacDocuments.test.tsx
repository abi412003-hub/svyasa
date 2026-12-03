import fs from "node:fs";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import IQACDocuments from "@/components/iqac/IQACDocuments";
import { calendarDocuments, naacDocuments } from "@/components/iqac/iqacData";
import { openPdf } from "@/utils/pdf";

vi.mock("@/utils/pdf", () => ({ openPdf: vi.fn() }));

const documents = [...naacDocuments, ...calendarDocuments];
const destroy = vi.fn();
const page = { getViewport: () => ({ width: 600, height: 800 }) };

describe("IQAC documents", () => {
  beforeEach(() => {
    class Observer {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    vi.stubGlobal("IntersectionObserver", Observer);
    vi.stubGlobal("ResizeObserver", Observer);
    vi.mocked(openPdf).mockResolvedValue({
      promise: Promise.resolve({ numPages: 3, getPage: async () => page }),
      destroy,
    } as never);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("has all 16 documents of the earlier IQAC page, each a real PDF on this site", () => {
    expect(naacDocuments).toHaveLength(9);
    expect(calendarDocuments).toHaveLength(7);
    expect(new Set(documents.map((d) => d.pdfUrl)).size).toBe(16);
    for (const { pdfUrl } of documents) {
      expect(fs.readFileSync(`public${pdfUrl}`).subarray(0, 5).toString(), pdfUrl).toBe("%PDF-");
    }
  });

  it("gives every document a Preview button and no download", () => {
    const { container } = render(<IQACDocuments />);
    for (const { title } of documents) {
      expect(screen.getByRole("button", { name: `Preview ${title}` })).toBeInTheDocument();
    }
    expect(screen.queryByText(/download/i)).toBeNull();
    expect(container.querySelector("a")).toBeNull();
  });

  it("opens the chosen document in a window and closes it", async () => {
    render(<IQACDocuments />);
    fireEvent.click(screen.getByRole("button", { name: "Preview Criteria VII" }));
    const dialog = await screen.findByRole("dialog", { name: "Criteria VII" });
    expect(openPdf).toHaveBeenCalledWith("/documents/iqac/criteria-7.pdf");
    expect(await within(dialog).findByText("3 pages")).toBeInTheDocument();
    expect(within(dialog).queryByText(/download/i)).toBeNull();
    fireEvent.click(within(dialog).getByRole("button", { name: "Close preview" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(destroy).toHaveBeenCalled();
  });

  it("offers to try again when a document does not open", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    vi.mocked(openPdf).mockRejectedValueOnce(new Error("offline"));
    render(<IQACDocuments />);
    fireEvent.click(screen.getByRole("button", { name: "Preview Feedbacks" }));
    fireEvent.click(await screen.findByRole("button", { name: "Try again" }));
    expect(await screen.findByText("3 pages")).toBeInTheDocument();
  });
});
