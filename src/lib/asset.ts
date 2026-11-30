/** Prefixes a file from /public with the app's base URL (works when deployed in a sub-folder). */
export function asset(file: string): string {
  return import.meta.env.BASE_URL.replace(/\/$/, '') + file
}
