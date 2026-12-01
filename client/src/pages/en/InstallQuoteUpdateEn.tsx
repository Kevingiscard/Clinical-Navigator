import { useState } from "react";
import { EnShell } from "../EnglishPages";
import { saveFile } from "@/lib/saveFile";

// English versions of /fr/installer, /fr/offre-sur-devis and /fr/mise-a-jour.

export function InstallPageEn() {
  return (
    <EnShell current="install" frHref="/fr/installer">
      <section className="container max-w-3xl py-12">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Install</p>
        <h1 className="mt-3 font-serif text-4xl font-bold text-[#0d2b36]">Install KAKÈLAB on your phone</h1>
        <p className="mt-4 text-lg leading-8 text-[#3f5a56]">KAKÈLAB is a web application (PWA): free, no account, no app store. Installing adds an icon to your home screen and keeps recently read pages available offline.</p>
        <h2 className="mt-8 text-xl font-bold text-[#0d2b36]">Android (Chrome, Edge, Firefox)</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-[#18323a]">
          <li>Open https://kakelab-africa.pages.dev in the browser.</li>
          <li>Open the browser menu (three dots).</li>
          <li>Tap "Add to Home screen" or "Install app".</li>
        </ol>
        <h2 className="mt-8 text-xl font-bold text-[#0d2b36]">iPhone / iPad (Safari)</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-[#18323a]">
          <li>Open https://kakelab-africa.pages.dev in Safari.</li>
          <li>Tap the Share button, then "Add to Home Screen".</li>
        </ol>
        <h2 className="mt-8 text-xl font-bold text-[#0d2b36]">Honest limits</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-[#18323a]">
          <li>Offline mode covers pages already viewed, not the whole site.</li>
          <li>The notebook and progress stay on the device; uninstalling erases them.</li>
          <li>No store listing has been submitted. Draft store text exists for a future decision, nothing more.</li>
        </ul>
      </section>
    </EnShell>
  );
}

export function QuotePageEn() {
  return (
    <EnShell current="quote" frHref="/fr/offre-sur-devis">
      <section className="container max-w-3xl py-12">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Services</p>
        <h1 className="mt-3 font-serif text-4xl font-bold text-[#0d2b36]">Quote on request, by email</h1>
        <p className="mt-4 text-lg leading-8 text-[#3f5a56]">KAKÈLAB is free and stays free: modules, scenarios, quizzes, the design studio, sources. Some requests mean human work; those are quoted in writing, by email, outside the application.</p>
        <h2 className="mt-8 text-xl font-bold text-[#0d2b36]">What can be quoted</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-[#18323a]">
          <li>Methodological review of a document (question, estimand, protocol coherence).</li>
          <li>Team training (online session, material provided).</li>
          <li>Adapting a module or checklist to a specific context.</li>
        </ul>
        <h2 className="mt-8 text-xl font-bold text-[#0d2b36]">How to ask for a quote</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-[#18323a]">
          <li>Describe the need, the context (country, study type) and the hoped-for deadline.</li>
          <li>Include no participant data: no name, no identifier, no record.</li>
          <li>Send the request to <a className="font-semibold text-[#1c5a50] underline" href="mailto:kevingiscard93@outlook.com?subject=Quote%20request%20%E2%80%94%20KAK%C3%88LAB">kevingiscard93@outlook.com</a>.</li>
        </ol>
        <p className="mt-4 text-sm leading-6 text-[#3f5a56]">The reply states the content, the timeline and the proposed price. Nothing is binding without written agreement. There is no payment anywhere in the site's screens: if a screen asks you to pay, it is not KAKÈLAB.</p>
        <h2 className="mt-8 text-xl font-bold text-[#0d2b36]">What will never be sold</h2>
        <p className="mt-3 leading-7 text-[#18323a]">Notebooks, progress and anything typed into the site are never sold, transferred or shared. They stay in the device's browser (see the French pages <a className="font-semibold text-[#1c5a50] underline" href="/fr/mes-donnees">Mes données</a> and <a className="font-semibold text-[#1c5a50] underline" href="/fr/confidentialite">Confidentialité</a>).</p>
      </section>
    </EnShell>
  );
}

const KIT = `UPDATE KIT — KAKELAB (paste this before any change request)

1. IDENTITY
- Name: KAKÈLAB, a public methodological notebook for clinical research.
- Address: https://kakelab-africa.pages.dev (Cloudflare Pages hosting, free tier).
- Source code: https://github.com/cafebenin/Clinical-Navigator (main branch).
- Content licence: CC BY 4.0. French by default, entry pages in English.
- Public contact: kevingiscard93@outlook.com.

2. ARCHITECTURE
- React + Vite + Tailwind app, fully static: no server, no accounts, no database.
- User data (guided path, quiz, notebook) stays in localStorage, keys kakelab-* and cn_*.
- Service worker (sw.js) for offline re-reading; manifest.webmanifest for install (PWA).
- Production build: pnpm build:static (vite build + route copies + prerender + per-route SEO meta).
- Hosting: Cloudflare Pages, project kakelab-africa, main branch.

3. CONTENT (where to change what)
- Modules and scenarios: shared/clinicalModules.ts and shared/clinicalContent.ts.
- Verified official references: shared/referenceRegistry.ts (every source has a URL and a date).
- Module -> source links: shared/moduleResources.ts.
- Pages: client/src/pages/ ; editorial styles: client/src/styles/.

4. NON-NEGOTIABLE RULES
- Free only: no payment, subscription or fake purchase button in the screens.
- No patient data: free-text fields go through the identifier filter (client/src/lib/identifierFilter.ts).
- No invented sources: every clinical claim cites a dated official source.
- Nothing is removed from the site without an explicit request; we add, we do not delete.
- No store submission, no developer account, no domain or DNS change without the owner's decision.
- No person's name or postal address on public pages.

5. BEFORE PUBLISHING (mandatory)
- pnpm test (vitest suite) and pnpm typecheck must pass.
- pnpm build:static must succeed; check a few pages locally, then online after deployment.

6. TYPICAL REQUEST
"Here is the KAKÈLAB update kit. I want [describe the change]. Propose the changes file by file, without removing content, following the rules in section 4, and list which tests to run before publishing."`;

export function UpdateKitPageEn() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(KIT); setCopied(true); window.setTimeout(() => setCopied(false), 3000); }
    catch { setCopied(false); }
  };
  return (
    <EnShell current="updatekit" frHref="/fr/mise-a-jour">
      <section className="container max-w-3xl py-12">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Maintenance</p>
        <h1 className="mt-3 font-serif text-4xl font-bold text-[#0d2b36]">Update kit</h1>
        <p className="mt-4 text-lg leading-8 text-[#3f5a56]">This kit describes the site for a coding assistant (ChatGPT, Gemini or another). Paste it at the start of the conversation before any change request: it states the site's identity, architecture and rules. It contains no secrets.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={copy} className="rounded-lg bg-[#0d2b36] px-4 py-2 text-sm font-semibold text-white">{copied ? "Copied" : "Copy the kit"}</button>
          <button type="button" onClick={() => saveFile("kakelab-update-kit.txt", KIT, "text/plain")} className="rounded-lg border border-[#b8d7cd] px-4 py-2 text-sm font-semibold text-[#1c5a50]">Download the kit</button>
        </div>
        <pre tabIndex={0} aria-label="Update kit content" className="mt-6 max-h-[34rem] overflow-auto whitespace-pre-wrap rounded-xl border border-[#dce9e4] bg-white p-5 text-xs leading-5 text-[#18323a]">{KIT}</pre>
        <p className="mt-4 text-sm leading-6 text-[#3f5a56]">After any change obtained from an assistant, publishing goes through the tests in section 5. When in doubt about a change, ask for an explanation of the diff before applying it.</p>
      </section>
    </EnShell>
  );
}
