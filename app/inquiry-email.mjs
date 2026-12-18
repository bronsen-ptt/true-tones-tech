// Keep the recipient and subject fixed. Only the message body uses visitor input.
export function inquiryEmail(recipient, fields) {
  const lines = [];
  for (const key of [
    "Name", "Church or organization", "email", "Phone", "Location",
    "Church link", "Service needed", "Permission to contact",
  ]) {
    const value = fields.get(key)?.trim();
    if (value) lines.push(`${key === "email" ? "Email" : key}: ${value}`);
  }
  const message = fields.get("Message")?.trim().replace(/\r?\n/g, "\r\n");
  if (message) lines.push("", message);
  const subject = encodeURIComponent("New True Tones Tech website inquiry");
  return `mailto:${recipient}?subject=${subject}&body=${encodeURIComponent(lines.join("\r\n"))}`;
}
