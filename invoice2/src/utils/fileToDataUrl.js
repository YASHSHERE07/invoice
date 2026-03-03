export async function fileToDataUrl(file, { maxBytes = 2_000_000 } = {}) {
  if (!file) throw new Error("No file provided");
  if (file.size > maxBytes) {
    throw new Error(`File too large. Max ${(maxBytes / 1_000_000).toFixed(1)}MB`);
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.onload = () => resolve(String(reader.result || ""));
    reader.readAsDataURL(file);
  });
}
