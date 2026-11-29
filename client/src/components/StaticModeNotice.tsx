import { Info, X } from "lucide-react";
import { useState } from "react";
import { STATIC_ONLY } from "@/lib/runtime";
import { useIsEnglish } from "@/lib/useIsEnglish";

const KEY = "cn_static_notice_v1";
function wasDismissed() { try { return window.localStorage.getItem(KEY) === "1"; } catch { return false; } }

export function StaticModeNotice() {
  const en = useIsEnglish();
  const [dismissed, setDismissed] = useState(wasDismissed);
  if (!STATIC_ONLY || dismissed) return null;
  const close = () => { try { window.localStorage.setItem(KEY, "1"); } catch { /* stockage indisponible */ } setDismissed(true); };
  return (
    <div role="status" className="border-b border-[#e5e5e5] bg-[#f5f5f5] px-4 py-1.5 text-xs text-[#404040]">
      <div className="container flex items-center justify-between gap-3">
        <span className="flex items-center gap-2">
          <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {en ? "Public version, no account: the French-language guided paths “I have a problem” and “Design a trial” work without a server." : "Version publique sans compte : les parcours « J’ai un problème » et « Concevoir un essai » sont utilisables, sans serveur."}
        </span>
        </span>
        <button type="button" onClick={close} aria-label={en ? "Close this message" : "Fermer ce message"} className="shrink-0 rounded p-1 hover:bg-[#e5e5e5]">
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
