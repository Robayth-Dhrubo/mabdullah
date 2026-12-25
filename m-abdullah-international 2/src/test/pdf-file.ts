import type { UploadedFile } from "@/server/repository";

/** A small file that starts and ends the way a real PDF does. */
export function pdfFile(name = "cv.pdf"): UploadedFile {
  const bytes = new TextEncoder().encode(
    "%PDF-1.4\n1 0 obj\n<< /Type /Catalog >>\nendobj\ntrailer\n<< /Root 1 0 R >>\n%%EOF\n",
  );
  return { name, type: "application/pdf", bytes, size: bytes.length };
}
