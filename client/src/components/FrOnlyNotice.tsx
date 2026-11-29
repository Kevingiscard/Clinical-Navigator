import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { frToEnPath } from "@/lib/enRoutes";

// Shown on a French page that has no English version, only when the visitor came from the English pages.
export function FrOnlyNotice() {
  const [location] = useLocation();
  const [fromEnglish, setFromEnglish] = useState(false);
  useEffect(() => {
    try { setFromEnglish(window.sessionStorage.getItem("cn-lang") === "en"); } catch { setFromEnglish(false); }
  }, [location]);
  if (!fromEnglish || location.startsWith("/en") || frToEnPath(location)) return null;
  return <div role="status" lang="en" className="border-b border-[#e5e5e5] bg-[#fff8e6] px-4 py-2 text-sm text-[#4a3b10]">
    <div className="container">This page is available in French only. <Link href="/en" className="font-semibold underline">Back to the English pages</Link></div>
  </div>;
}
