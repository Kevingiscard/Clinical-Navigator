import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Search } from "lucide-react";
import { CommandDialog, CommandEmpty, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { sitePagesIndex } from "@/lib/sitePages";

// Recherche locale dans l'index des pages du site. Rien n'est envoyé à un serveur.
const pages = sitePagesIndex.filter(page => !/\/fr\/(admin|mon-espace|mes-|favoris|diagnostic)/.test(page.route));

export function SiteSearch() {
  const [open, setOpen] = useState(false);
  const [, navigate] = useLocation();
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setOpen(value => !value); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return <>
    <button type="button" onClick={() => setOpen(true)} aria-label="Rechercher dans le site (Ctrl+K)" className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#cfe0da] px-3 text-sm font-semibold text-[#0d2b36] transition hover:bg-[#eaf3ef]">
      <Search className="h-4 w-4" aria-hidden="true" /><span className="hidden xl:inline">Rechercher</span><kbd className="hidden rounded border border-[#cfe0da] px-1.5 text-[0.7rem] text-[#58716f] xl:inline">Ctrl K</kbd>
    </button>
    <CommandDialog open={open} onOpenChange={setOpen} title="Rechercher dans le site" description="Tapez un mot pour trouver une page. La recherche se fait sur votre appareil.">
      <CommandInput placeholder="Rechercher une page, un outil, un terme…" aria-label="Rechercher une page" />
      <CommandList>
        <CommandEmpty>Aucune page trouvée. Essayez un autre mot, ou ouvrez le plan du site.</CommandEmpty>
        {pages.map(page => <CommandItem key={page.route} value={`${page.title} ${page.description} ${page.keywords.join(" ")}`} onSelect={() => { setOpen(false); navigate(page.route); }}>
          <span className="flex flex-col"><span className="font-semibold">{page.title}</span><span className="line-clamp-1 text-xs text-[#58716f]">{page.description}</span></span>
        </CommandItem>)}
      </CommandList>
    </CommandDialog>
  </>;
}
