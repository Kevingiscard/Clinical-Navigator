import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Search } from "lucide-react";
import { Command, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { sitePagesIndex } from "@/lib/sitePages";

// Recherche locale dans l'index des pages du site. Rien n'est envoyé à un serveur.
const pages = sitePagesIndex.filter(page => !/\/fr\/(admin|mon-espace|mes-|favoris|diagnostic)/.test(page.route));

export function SiteSearch() {
  const [open, setOpen] = useState(false);
  const [, navigate] = useLocation();
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/\s+/).filter(Boolean);
  const found = pages.filter(page => { const hay = `${page.title} ${page.description} ${page.keywords.join(" ")}`.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); return words.every(word => hay.includes(word)); });
  const norm = (text: string) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const ranked = [...found].sort((x, y) => Number(words.every(w => norm(y.title).includes(w))) - Number(words.every(w => norm(x.title).includes(w))));
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setOpen(value => !value); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return <>
    <button type="button" onClick={() => setOpen(true)} aria-label="Rechercher dans le site (Ctrl+K)" className="inline-flex h-10 w-10 items-center justify-center gap-2 rounded-lg border border-[#cfe0da] xl:w-auto xl:px-3 text-sm font-semibold text-[#0d2b36] transition hover:bg-[#eaf3ef]">
      <Search className="h-4 w-4" aria-hidden="true" /><span className="hidden xl:inline">Rechercher</span><kbd className="hidden rounded border border-[#cfe0da] px-1.5 text-[0.7rem] text-[#58716f] xl:inline">Ctrl K</kbd>
    </button>
    <Dialog open={open} onOpenChange={value => { setOpen(value); if (!value) setQuery(""); }}>
      <DialogContent className="overflow-hidden p-0" showCloseButton={false}>
        <DialogTitle className="sr-only">Rechercher dans le site</DialogTitle>
        <DialogDescription className="sr-only">Tapez un mot pour trouver une page. La recherche se fait sur votre appareil.</DialogDescription>
        <Command shouldFilter={false}>
          <CommandInput value={query} onValueChange={setQuery} placeholder="Rechercher une page, un outil, un terme…" aria-label="Rechercher une page" />
          <CommandList>
            {ranked.length === 0 ? <CommandItem disabled value="aucun-resultat">Aucune page trouvée. Essayez un autre mot, ou ouvrez le plan du site.</CommandItem> : null}
            {ranked.map(page => <CommandItem key={page.route} value={page.route} onSelect={() => { setOpen(false); setQuery(""); navigate(page.route); }}>
              <span className="flex flex-col"><span className="font-semibold">{page.title}</span><span className="line-clamp-1 text-xs text-[#58716f]">{page.description}</span></span>
            </CommandItem>)}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  </>;
}
