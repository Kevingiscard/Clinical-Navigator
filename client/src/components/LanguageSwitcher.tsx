import { Languages } from "lucide-react";
import { Link, useLocation } from "wouter";
import { frToEnPath } from "@/lib/enRoutes";

export function LanguageSwitcher() {
  const [location] = useLocation();
  const target = frToEnPath(location) ?? "/en";
  return <Link href={target} hrefLang="en" lang="en" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#cfe0da] px-3 py-2 text-xs font-bold text-[#294d4b] no-underline hover:bg-[#e7f3ed]" aria-label="Read this site in English"><Languages className="h-4 w-4" aria-hidden="true" /><span className="hidden min-[380px]:inline">English</span></Link>;
}
