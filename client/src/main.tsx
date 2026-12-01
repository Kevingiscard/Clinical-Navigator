import type { ReactNode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { STATIC_ONLY } from "./lib/runtime";
import "./lib/i18n";
import { initHeadingIcons } from "./lib/headingIcons";
import "./index.css";
import "./styles/micro.css";
import "./styles/typo.css";
import "./styles/concentric.css";
import "./styles/pastel-preview.css";

if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    void navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).then(registration => {
      registration.addEventListener("updatefound", () => {
        const worker = registration.installing;
        if (!worker) return;
        worker.addEventListener("statechange", () => {
          if (worker.state === "installed" && navigator.serviceWorker.controller) {
            worker.postMessage({ type: "SKIP_WAITING" });
          }
        });
      });
    }).catch(error => console.warn("[PWA] Service worker unavailable", error));
  });
}

async function bootstrap() {
  initHeadingIcons();
  const rootElement = document.getElementById("root")!;
  // Static builds alias "@/lib/trpc" to an inert stub, so the full provider
  // stack (tRPC client, React Query, superjson) only loads when a backend exists.
  let tree: ReactNode = <App />;
  if (!STATIC_ONLY) {
    const { AppProviders, createAppQueryClient, createAppTrpcClient } = await import("./AppProviders");
    const queryClient = createAppQueryClient();
    const trpcClient = createAppTrpcClient();
    tree = (
      <AppProviders queryClient={queryClient} trpcClient={trpcClient}>
        <App />
      </AppProviders>
    );
  }
  // Seule l'accueil est hydratée : les autres pages pré-rendues utilisent des
  // composants de route en lazy, dont le premier rendu client (fallback Suspense)
  // ne peut pas correspondre au HTML pré-rendu (erreur React #418). Pour elles,
  // createRoot remplace le contenu pré-rendu par le même arbre, côté client.
  const barePath = window.location.pathname.replace(/\/+$/, "");
  if (rootElement.hasChildNodes() && barePath === "") {
    hydrateRoot(rootElement, tree);
  } else {
    createRoot(rootElement).render(tree);
  }
}

void bootstrap();
