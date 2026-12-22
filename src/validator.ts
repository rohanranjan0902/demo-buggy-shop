export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(trimmed);
}

export function parseUserSettings(rawJson: string): Record<string, string> {
  try {
    return JSON.parse(rawJson) as Record<string, string>;
  } catch (err) {
    console.error("Failed to parse user settings JSON:", err);
  }
  return {};
}
