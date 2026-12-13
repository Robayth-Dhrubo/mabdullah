import {
  applicationSchema,
  enquirySchema,
  manpowerRequestSchema,
} from "@/lib/schemas";
import type { Repository, UploadedFile } from "./repository";
export function fictionalCV(): UploadedFile {
  const content =
    "BT /F1 20 Tf 65 720 Td (Demonstration CV) Tj 0 -40 Td /F1 12 Tf (Example Candidate - Fictional profile for testing only) Tj 0 -24 Td (Trade: Construction - Two years of supervised experience.) Tj ET";
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Length " + content.length + " >>\nstream\n" + content + "\nendstream",
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = objects.map((obj, i) => {
    const offset = pdf.length;
    pdf += i + 1 + " 0 obj\n" + obj + "\nendobj\n";
    return String(offset).padStart(10, "0") + " 00000 n \n";
  });
  const xref = pdf.length;
  pdf +=
    "xref\n0 6\n0000000000 65535 f \n" +
    offsets.join("") +
    "trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n" +
    xref +
    "\n%%EOF\n";
  const bytes = new TextEncoder().encode(pdf);
  return {
    name: "demo.pdf",
    type: "application/pdf",
    bytes,
    size: bytes.length,
  };
}
// No free-text fields or uploads from the visitor enter this path.
export async function saveExample(
  repo: Repository,
  kind: "application" | "candidate" | "employer",
) {
  const base = {
    phone: "+0000000000",
    email: "demo@example.invalid",
    consent: true,
    message: "Demo only. No reply required.",
  };
  if (kind === "application") {
    const input = applicationSchema.parse({
      ...base,
      fullName: "Demo Candidate",
      presentAddress: "Fictional training centre",
      education: "Technical certificate",
      experience: "Two years in construction",
      languages: "Bangla, English",
      passportStatus: "Demo only",
    });
    return repo.createApplication(input, fictionalCV());
  }
  if (kind === "candidate")
    await repo.createEnquiry(
      kind,
      enquirySchema.parse({ ...base, name: "Demo Enquiry" }),
    );
  else {
    const trade = (await repo.adminListTradeGroups())[0];
    if (!trade) throw new Error("No trade groups");
    await repo.createEnquiry(
      kind,
      manpowerRequestSchema.parse({
        ...base,
        company: "Demo Employer",
        contactName: "Demo Coordinator",
        categorySlug: trade.slug,
        headcount: 5,
        roles: "Fictional trade team",
        terms: "Example only. No offer of employment.",
        timeline: "Planning only",
      }),
    );
  }
  return {};
}
