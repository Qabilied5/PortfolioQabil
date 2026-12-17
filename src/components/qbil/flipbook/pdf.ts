/* PDF -> gambar halaman. pdfjs-dist hanya dimuat di browser, saat pertama kali dibutuhkan. */
import type { PDFDocumentProxy, PDFPageProxy } from "pdfjs-dist";

type PdfJs = typeof import("pdfjs-dist");
type RenderParams = Parameters<PDFPageProxy["render"]>[0];

export interface PdfMeta {
  doc: PDFDocumentProxy;
  pageCount: number;
}

let libPromise: Promise<PdfJs> | null = null;
const docs = new Map<string, Promise<PdfMeta>>();
const images = new Map<string, Promise<string>>();

function loadLib(): Promise<PdfJs> {
  if (!libPromise) {
    libPromise = import("pdfjs-dist").then((lib) => {
      if (!lib.GlobalWorkerOptions.workerSrc) {
        lib.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
      }
      return lib;
    });
    libPromise.catch(() => {
      libPromise = null;
    });
  }
  return libPromise;
}

/** Memuat dokumen sekali saja; hasilnya di-cache per `src`. */
export function loadPdf(src: string): Promise<PdfMeta> {
  let p = docs.get(src);
  if (!p) {
    p = (async () => {
      const lib = await loadLib();
      const doc = await lib.getDocument({ url: src }).promise;
      return { doc, pageCount: doc.numPages };
    })();
    docs.set(src, p);
    p.catch(() => docs.delete(src));
  }
  return p;
}

/** Pemanasan (hover/fokus): tidak pernah melempar error. */
export function preloadPdf(src: string): void {
  loadPdf(src).catch(() => undefined);
}

const QUALITY_STEPS = [1000, 1400, 1800, 2400];

/** Lebar gambar (px) yang cukup tajam untuk halaman selebar `cssPageW` px di layar ini. */
export function pickRenderWidth(cssPageW: number): number {
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  const need = cssPageW * dpr * 1.25;
  return QUALITY_STEPS.find((s) => s >= need) ?? QUALITY_STEPS[QUALITY_STEPS.length - 1];
}

/**
 * Render satu halaman ke canvas, lalu simpan sebagai JPEG (object URL).
 * Canvas langsung dilepas: gambar JPEG jauh lebih hemat memori daripada 11 canvas besar,
 * terutama di iOS Safari yang membatasi total memori canvas.
 */
export function renderPageImage(src: string, pdf: PdfMeta, pageNumber: number, width: number): Promise<string> {
  const key = `${src}#${pageNumber}@${width}`;
  let p = images.get(key);
  if (!p) {
    p = (async () => {
      const page = await pdf.doc.getPage(pageNumber);
      const base = page.getViewport({ scale: 1 });
      const viewport = page.getViewport({ scale: width / base.width });
      const canvas = document.createElement("canvas");
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) throw new Error("Canvas 2D tidak tersedia");
      /* canvas + canvasContext: v5/v6 memakai `canvas`, versi lama memakai `canvasContext`. */
      const params = { canvas, canvasContext: ctx, viewport, background: "#ffffff" } as unknown as RenderParams;
      await page.render(params).promise;
      page.cleanup();
      const blob = await new Promise<Blob>((resolve, reject) =>
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("toBlob gagal"))), "image/jpeg", 0.92),
      );
      canvas.width = 0;
      canvas.height = 0;
      return URL.createObjectURL(blob);
    })();
    images.set(key, p);
    p.catch(() => images.delete(key));
  }
  return p;
}
