/** Check the container as well as the declared file type. This is not a malware scan. */
export function validUpload(
  file: { name: string; type: string; bytes: Uint8Array },
  kind: "cv" | "image",
) {
  const { name, type, bytes } = file;
  const starts = (...signature: number[]) =>
    signature.every((n, i) => bytes[i] === n);
  const text = (start: number, end?: number) =>
    new TextDecoder("latin1").decode(bytes.subarray(start, end));
  if (kind === "image") {
    if (type === "image/jpeg")
      return /\.jpe?g$/i.test(name) && starts(255, 216, 255);
    if (type === "image/png")
      return /\.png$/i.test(name) && starts(137, 80, 78, 71, 13, 10, 26, 10);
    return (
      type === "image/webp" &&
      /\.webp$/i.test(name) &&
      text(0, 4) === "RIFF" &&
      text(8, 12) === "WEBP"
    );
  }
  if (type === "application/pdf")
    return (
      /\.pdf$/i.test(name) &&
      text(0, 5) === "%PDF-" &&
      text(-1024).includes("%%EOF")
    );
  if (type === "application/msword")
    return /\.doc$/i.test(name) && starts(208, 207, 17, 224, 161, 177, 26, 225);
  if (
    type !==
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    !/\.docx$/i.test(name) ||
    !starts(80, 75, 3, 4)
  )
    return false;
  const zip = text(0);
  return (
    zip.includes("[Content_Types].xml") &&
    zip.includes("word/document.xml") &&
    !zip.includes("vbaProject.bin")
  );
}
