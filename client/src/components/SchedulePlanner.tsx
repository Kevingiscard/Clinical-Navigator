import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CalendarClock } from "lucide-react";
import "@/styles/schedule.css";

type Lang = "fr" | "en";
type Block = { name: string; dur: number; gap: number };
type Row = { name: string; blocks: Block[] };

const T = {
  fr: {
    title: "Simuler un décalage du calendrier",
    tabs: ["Calendrier", "Comment l’utiliser"],
    intro: "Glissez un bloc, ou utilisez les boutons : les étapes suivantes de la même ligne suivent. Les durées de départ sont des valeurs d’exemple à remplacer par les vôtres, pas une recommandation.",
    unit: "sem.",
    rows: [
      { name: "Réglementaire", blocks: ["Dossier éthique", "Autorisation de l’autorité"] },
      { name: "Opérationnel", blocks: ["Mise en place des sites", "Formation de l’équipe", "Première inclusion"] },
    ],
    dur: "Durée (semaines)", back: "Avancer 1 sem.", fwd: "Décaler 1 sem.",
    total: (w: number) => `Fin la plus tardive : semaine ${w}`,
    moved: (n: string, w: number) => `Décalage de ${w} sem. : ${n}`,
    advanced: (n: string, w: number) => `Avance de ${w} sem. : ${n}`,
    undo: "Annuler", week: "S",
    help: ["Chaque ligne est une suite d’étapes. Un décalage d’une étape repousse toutes les suivantes de la ligne.", "Il n’y a pas de dépendance calculée entre les deux lignes : la simulation ne remplace pas votre planning de projet.", "Tout est calculé dans votre navigateur. Rien n’est envoyé, rien n’est enregistré : si vous fermez la page, la simulation disparaît."],
    gapOf: "Écart avant l’étape",
    region: "Calendrier défilant horizontalement",
    status: (n: string, w: number) => `${n} : écart avant l’étape ${w} sem.`,
  },
  en: {
    title: "Simulate a schedule shift",
    tabs: ["Schedule", "How to use it"],
    intro: "Drag a block, or use the buttons: the following steps in the same row move with it. The starting durations are example values to replace with your own, not a recommendation.",
    unit: "wk",
    rows: [
      { name: "Regulatory", blocks: ["Ethics submission", "Authority authorisation"] },
      { name: "Operational", blocks: ["Site set-up", "Team training", "First enrolment"] },
    ],
    dur: "Duration (weeks)", back: "Move 1 wk earlier", fwd: "Delay 1 wk",
    total: (w: number) => `Latest end: week ${w}`,
    moved: (n: string, w: number) => `${n} delayed by ${w} wk`,
    advanced: (n: string, w: number) => `${n} moved earlier by ${w} wk`,
    undo: "Undo", week: "W",
    help: ["Each row is a sequence of steps. Delaying one step pushes back all the following steps in the row.", "No dependency is calculated between the two rows: the simulation does not replace your project plan.", "Everything is calculated in your browser. Nothing is sent and nothing is saved: if you close the page, the simulation is gone."],
    gapOf: "Gap before the step",
    region: "Horizontally scrollable schedule",
    status: (n: string, w: number) => `${n}: gap before the step ${w} wk`,
  },
} as const;

const initial = (lang: Lang): Row[] => T[lang].rows.map(r => ({ name: r.name, blocks: r.blocks.map(name => ({ name, dur: 4, gap: 0 })) }));
const layout = (row: Row, drag?: { r: number; i: number; d: number }, ri?: number) => {
  let t = 0;
  return row.blocks.map((b, i) => {
    const extra = drag && drag.r === ri && i === drag.i ? drag.d : 0;
    const start = t + b.gap + extra; t = start + b.dur; return { start, end: t };
  });
};

export default function SchedulePlanner({ lang }: { lang: Lang }) {
  const s = T[lang];
  const [rows, setRows] = useState<Row[]>(() => initial(lang));
  const [tab, setTab] = useState(0);
  const [drag, setDrag] = useState<{ r: number; i: number; d: number } | null>(null);
  const [toast, setToast] = useState<{ text: string; undo: () => void } | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const [live, setLive] = useState("");
  const tabsRef = useRef<HTMLDivElement>(null); const pillRef = useRef<HTMLSpanElement>(null);
  const trackRef = useRef<HTMLDivElement>(null); const timer = useRef<number | undefined>(undefined);
  const x0 = useRef(0); const toastRef = useRef<HTMLDivElement>(null);

  const movePill = () => { const t = tabsRef.current?.querySelectorAll<HTMLElement>("[role=tab]")[tab]; const p = pillRef.current; if (t && p) { p.style.width = t.offsetWidth + "px"; p.style.transform = `translateX(${t.offsetLeft}px)`; } };
  useLayoutEffect(movePill, [tab]);
  useEffect(() => { window.addEventListener("resize", movePill); return () => window.removeEventListener("resize", movePill); });

  const laid = rows.map((r, ri) => layout(r, drag ?? undefined, ri));
  const maxEnd = Math.max(...laid.flat().map(l => l.end), 1);
  const horizon = Math.max(16, maxEnd + 6);
  const realEnd = Math.max(...rows.map(r => layout(r).slice(-1)[0].end));

  const lift = () => { let top = window.innerHeight; document.querySelectorAll("aside[role=region]").forEach(el => { if (getComputedStyle(el).position === "fixed") top = Math.min(top, el.getBoundingClientRect().top); }); const b = Math.max(16, window.innerHeight - top + 12); toastRef.current?.style.setProperty("--sp-b", b + "px"); };
  const say = (text: string, undo: () => void) => { lift(); setToast({ text, undo }); setLive(text); window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setToast(null), 6000); };
  const setGap = (r: number, i: number, gap: number) => setRows(rs => rs.map((row, ri) => ri !== r ? row : { ...row, blocks: row.blocks.map((b, bi) => bi === i ? { ...b, gap: Math.max(0, gap) } : b) }));
  const shift = (r: number, i: number, d: number) => {
    const before = rows[r].blocks[i].gap; const after = Math.max(0, before + d); const delta = after - before; if (!delta) return;
    setGap(r, i, after); const n = rows[r].blocks[i].name;
    say(delta > 0 ? s.moved(n, delta) : s.advanced(n, -delta), () => setGap(r, i, before));
  };
  const setDur = (r: number, i: number, v: string) => { const n = Math.min(52, Math.max(1, Math.round(Number(v) || 1))); setRows(rs => rs.map((row, ri) => ri !== r ? row : { ...row, blocks: row.blocks.map((b, bi) => bi === i ? { ...b, dur: n } : b) })); };

  const wpx = () => (trackRef.current ? (trackRef.current.clientWidth - 110) / horizon : 20);
  const down = (e: React.PointerEvent, r: number, i: number) => { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); x0.current = e.clientX; setDrag({ r, i, d: 0 }); };
  const move = (e: React.PointerEvent) => { if (!drag) return; const raw = Math.round((e.clientX - x0.current) / wpx()); const d = Math.max(-rows[drag.r].blocks[drag.i].gap, raw); if (d !== drag.d) setDrag({ ...drag, d }); };
  const end = () => { if (!drag) return; const { r, i, d } = drag; setDrag(null); if (d) shift(r, i, d); };
  const key = (e: React.KeyboardEvent, r: number, i: number) => { if (e.key === "ArrowRight") { e.preventDefault(); shift(r, i, 1); } if (e.key === "ArrowLeft") { e.preventDefault(); shift(r, i, -1); } };

  const ticks = Array.from({ length: Math.floor(horizon / 4) + 1 }, (_, k) => k * 4);
  const left = (w: number) => `${(w / horizon) * 100}%`;

  return (
    <section className="min-w-0 max-w-full rounded-2xl border border-[#dbe8e3] bg-white p-6 shadow-sm" style={{ minWidth: 0 }} data-cn-nofold>
      <div className="flex items-center gap-2 text-[#2a8171]"><CalendarClock aria-hidden="true" /><h2 className="font-serif text-xl font-bold text-[#173e43]">{s.title}</h2></div>
      <p className="mt-3 text-sm leading-6 text-[#526b68]">{s.intro}</p>
      <div className="mt-4"><div className="sp-tabs" role="tablist" ref={tabsRef}><span className="sp-pill" ref={pillRef} aria-hidden="true" />
        {s.tabs.map((label, k) => <button key={label} type="button" role="tab" id={`sp-tab-${lang}-${k}`} aria-selected={tab === k} aria-controls={`sp-panel-${lang}-${k}`} className="sp-tab" onClick={() => setTab(k)}>{label}</button>)}
      </div></div>

      <div role="tabpanel" id={`sp-panel-${lang}-0`} aria-labelledby={`sp-tab-${lang}-0`} hidden={tab !== 0} className="sp-view" data-on={tab === 0}>
        <div className="sp-scroll" tabIndex={0} role="region" aria-label={s.region}>
          <div className="sp-track" ref={trackRef}>
            <div className="sp-ruler" aria-hidden="true">{ticks.map(t => <span key={t} style={{ left: left(t) }}>{s.week}{t}</span>)}</div>
            {rows.map((row, ri) => (
              <div className="sp-row" key={row.name}>
                <span className="sp-rowname">{row.name}</span>
                {row.blocks.map((b, i) => {
                  const l = laid[ri][i]; const dragging = drag?.r === ri && drag.i === i;
                  return <div key={b.name} className="sp-blk" role="group" tabIndex={0} aria-roledescription="draggable" aria-label={`${b.name}, ${s.week}${l.start} → ${s.week}${l.end}. ${lang === "fr" ? "Flèches gauche et droite pour décaler." : "Left and right arrows to shift."}`}
                    data-dragging={dragging} title={b.name}
                    style={{ left: left(l.start), width: `calc(${(b.dur / horizon) * 100}% - 4px)`, transitionDelay: drag && drag.r === ri && i > drag.i ? `${(i - drag.i) * 0.12}s` : "0s" }}
                    onPointerDown={e => down(e, ri, i)} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onKeyDown={e => key(e, ri, i)}>{b.name}</div>;
                })}
              </div>
            ))}
          </div>
        </div>
        <p className="mt-3 text-sm font-semibold text-[#173e43]">{s.total(realEnd)}</p>
        <ul className="sp-ctl">
          {rows.map((row, ri) => row.blocks.map((b, i) => (
            <li key={`${ri}-${i}`}>
              <span className="sp-n">{b.name}</span>
              <label className="flex items-center gap-2"><span>{s.dur}</span><input className="sp-dur" type="number" min={1} max={52} value={b.dur} onChange={e => setDur(ri, i, e.target.value)} /></label>
              <button type="button" className="sp-btn" onClick={() => shift(ri, i, -1)} disabled={b.gap === 0}>{s.back}</button>
              <button type="button" className="sp-btn" onClick={() => shift(ri, i, 1)}>{s.fwd}</button>
              <span className="text-xs text-[#5b746e]">{s.gapOf} : {b.gap} {s.unit}</span>
            </li>
          )))}
        </ul>
        {mounted && createPortal(
        <div className="sp-toast" role="region" aria-label={lang === "fr" ? "Notification de décalage" : "Shift notification"} ref={toastRef} data-on={Boolean(toast)} aria-hidden={!toast}>
          <span>{toast?.text}</span>
          <button type="button" className="sp-undo" tabIndex={toast ? 0 : -1} onClick={() => { toast?.undo(); setToast(null); }}>{s.undo}</button>
        </div>,
          document.body)}
        <p className="sr-only" role="status" aria-live="polite">{live}</p>
      </div>

      <div role="tabpanel" id={`sp-panel-${lang}-1`} aria-labelledby={`sp-tab-${lang}-1`} hidden={tab !== 1} className="sp-view" data-on={tab === 1}>
        <ul className="grid gap-2 text-sm leading-6 text-[#2d4d4e]">{s.help.map(h => <li key={h}>{h}</li>)}</ul>
      </div>
    </section>
  );
}
