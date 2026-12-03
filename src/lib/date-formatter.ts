// src/lib/date-formatter.ts (atau letakkan di file helper yang sudah ada)

export function formatIndonesianDate(dateString: string, language: "id" | "en" | "mad" | "jv" = "id") {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString; // Fallback jika format lama masih string bebas

  return date.toLocaleDateString(language === "en" ? "en-GB" : "id-ID", {
    timeZone: "Asia/Jakarta",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}