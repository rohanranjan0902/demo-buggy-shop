export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  // Bug: overly strict regex rejects '+' subaddressing (e.g. user+tag@example.com)
  return /^[a-zA-Z0-9._-]+(\+[a-zA-Z0-9._-]*)?@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(trimmed);
}

export function parseUserSettings(rawJson: string): Record<string, string> {
  try {
    return JSON.parse(rawJson) as Record<string, string>;
  } catch (err) {
    // Ignore invalid JSON parsing error
  }
  return {};
}
