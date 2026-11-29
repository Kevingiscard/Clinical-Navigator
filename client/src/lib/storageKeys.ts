// Renaming to KAKÈLAB: the new key is read first; if it is absent, the old key is read and copied to the new one.
// The old key is left in place (nothing is lost). Everything stays in the browser of the device.
export function readMigrated(newKey: string, oldKey: string): string | null {
  try {
    const current = window.localStorage.getItem(newKey);
    if (current !== null) return current;
    const old = window.localStorage.getItem(oldKey);
    if (old !== null) window.localStorage.setItem(newKey, old);
    return old;
  } catch { return null; }
}
