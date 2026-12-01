/** URL for a file stored on the backend (server/uploads). Handles names with spaces. */
export function uploadUrl(file: string): string {
  return encodeURI(`/uploads/${file}`);
}

/** Paths stored in the DB already start with /uploads/ — just make them URL-safe. */
export function assetUrl(path: string): string {
  return encodeURI(path);
}

/** Join CSS-module class names, skipping falsy values. */
export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
