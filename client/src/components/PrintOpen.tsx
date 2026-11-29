import { useEffect } from "react";

// Ouvre les blocs repliables pour l'impression, puis les referme.
export function PrintOpen() {
  useEffect(() => {
    const opened: HTMLDetailsElement[] = [];
    const before = () => { document.querySelectorAll("details:not([open])").forEach(d => { (d as HTMLDetailsElement).open = true; opened.push(d as HTMLDetailsElement); }); };
    const after = () => { opened.splice(0).forEach(d => { d.open = false; }); };
    window.addEventListener("beforeprint", before); window.addEventListener("afterprint", after);
    return () => { window.removeEventListener("beforeprint", before); window.removeEventListener("afterprint", after); };
  }, []);
  return null;
}
