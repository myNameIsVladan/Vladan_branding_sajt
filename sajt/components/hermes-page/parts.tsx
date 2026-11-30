import type { ReactNode, CSSProperties } from "react";
import { Heading } from "@/components/study/study";
import "@/components/study/study.css";
import "./hermes-page.css";

/*
  Dijelovi stranice /hermes (dizajn/hermes.html). Tekst je u content/hermes/<jezik>.mdx.
  Sekcije „Sljedeći rad“ i završni poziv su iste kao u studijama (components/study).
*/

type Item = { title: string; text: string };

export function HmHero({ kicker, title, lead, meta, how, shot, shotAlt, bar, caption }: {
  kicker: string; title: ReactNode; lead: string; meta: { label: string; value: string; live?: boolean }[];
  how: string; shot: string; shotAlt: string; bar: string; caption: [string, string];
}) {
  return (
    <section className="cs-hero hm-hero dark-block">
      <div className="wrap">
        <div className="lbl">{kicker}</div>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        <div className="cs-meta">
          {meta.map((m) => <div key={m.label}><b>{m.label}</b><span>{m.live && <i className="live" aria-hidden="true" />}{m.value}</span></div>)}
          <a className="btn btn-s" href="#kako-radi">{how}&nbsp;↓</a>
        </div>
        <Editor bar={bar} shot={shot} alt={shotAlt} className="hm-editor" eager />
        <div className="cap"><span className="lbl">{caption[0]}</span><span className="lbl">{caption[1]}</span></div>
      </div>
    </section>
  );
}

export function Editor({ bar, shot, alt, className = "", eager }: { bar: string; shot: string; alt: string; className?: string; eager?: boolean }) {
  return (
    <div className={`editor ${className}`}>
      <div className="bar" aria-hidden="true"><i /><i /><i /><span className="url">{bar}</span></div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="shot" src={shot} alt={alt} width={1920} height={1020} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} decoding="async" />
    </div>
  );
}

export function Why({ label, big, children }: { label: string; big: ReactNode; children: string[] }) {
  return (
    <section className="cs-block">
      <div className="wrap two">
        <h2 className="lbl">{label}</h2>
        <div>
          <p className="big">{big}</p>
          {children.map((p) => <p className="sub-p" key={p}>{p}</p>)}
        </div>
      </div>
    </section>
  );
}

type Node = { name: string; text: string; state?: "hot" | "soon" };

// linije dijagrama: po jedna do svakog agenta; pune su za one koji rade, isprekidane za one u pripremi
function Wires({ agents, up }: { agents: Node[]; up?: boolean }) {
  return (
    <svg className="wires" viewBox="0 0 1000 70" preserveAspectRatio="none" aria-hidden="true">
      {agents.map((a, i) => {
        const x = Math.round(((i + 0.5) * 1000) / agents.length);
        return <path key={a.name} className={a.state === "soon" ? "f2" : undefined} d={up ? `M${x} 0 C${x} 40 500 30 500 70` : `M500 0 C500 40 ${x} 30 ${x} 70`} />;
      })}
    </svg>
  );
}

export function Tree({ label, title, chief, agents, bottom, legend, pipelineLabel, pipeline }: {
  label: string; title: ReactNode; chief: Node; agents: Node[]; bottom: (Node & { kind: "guard" | "out" })[];
  legend: [string, string]; pipelineLabel: string; pipeline: string[];
}) {
  return (
    <section className="cs-block show grid-bg" id="kako-radi">
      <div className="wrap">
        <Heading label={label} title={title} />
        <div className="tree">
          <div className="node chief-n"><span className="lbl">{chief.name}</span><b>{chief.text}</b></div>
          <Wires agents={agents} />
          <ul className="row8" style={{ "--cols": agents.length } as CSSProperties}>
            {agents.map((a) => (
              <li className={`node ${a.state ?? ""}`} key={a.name}><span className="lbl">{a.name}</span><b>{a.text}</b></li>
            ))}
          </ul>
          <Wires agents={agents} up />
          <div className="row3">
            {bottom.map((n) => <div className={`node ${n.kind}`} key={n.name}><span className="lbl">{n.name}</span><b>{n.text}</b></div>)}
          </div>
          <div className="legend"><span><i />{legend[0]}</span><span><i className="d" />{legend[1]}</span></div>
        </div>
        <div className="pipeline">
          <span className="lbl">{pipelineLabel}</span>
          <ol>{pipeline.map((p) => <li key={p}>{p}</li>)}</ol>
        </div>
      </div>
    </section>
  );
}

type Row = { time: string; text: string; who: string; kind?: "agent" | "me" };

export function Day({ label, title, rows }: { label: string; title: ReactNode; rows: Row[] }) {
  return (
    <section className="cs-block">
      <div className="wrap">
        <Heading label={label} title={title} />
        <ol className="day">
          <li className="day-line" aria-hidden="true" />
          {rows.map((r) => (
            <li className={`dr${r.kind === "me" ? " me" : ""}`} key={r.time}>
              <time>{r.time}</time>
              <p>{r.text}</p>
              <span className={`who${r.kind === "agent" ? " a" : ""}`}>{r.who}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Dashboard({ label, title, bar, shot, shotAlt, caption, phone, phoneAlt, phoneCaption, stacks }: {
  label: string; title: ReactNode; bar: string; shot: string; shotAlt: string; caption: string;
  phone: string; phoneAlt: string; phoneCaption: string; stacks: { label: string; items: string[] }[];
}) {
  return (
    <section className="cs-block dark-block">
      <div className="wrap">
        <Heading label={label} title={title} />
        <div className="show-grid">
          <div>
            <Editor bar={bar} shot={shot} alt={shotAlt} />
            <div className="cap"><span className="lbl">{caption}</span></div>
          </div>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="ph tg-ph"><img src={phone} alt={phoneAlt} loading="lazy" decoding="async" /></div>
            <div className="cap"><span className="lbl">{phoneCaption}</span></div>
          </div>
        </div>
        {stacks.map((s, i) => (
          <div className={`stack${i ? " stack-2" : ""}`} key={s.label}>
            <span className="lbl">{s.label}</span>
            <ul>{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Phases({ label, title, items }: { label: string; title: ReactNode; items: (Item & { tag: string; on?: boolean })[] }) {
  return (
    <section className="cs-block">
      <div className="wrap">
        <Heading label={label} title={title} />
        <ol className="phases">
          {items.map((p) => (
            <li className={`phs${p.on ? " on" : ""}`} key={p.tag}>
              <span className="lbl">{p.tag}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ForBusiness({ label, title, text, items }: { label: string; title: ReactNode; text: string; items: Item[] }) {
  return (
    <section className="cs-block show grid-bg">
      <div className="wrap">
        <div className="two">
          <div className="lbl">{label}</div>
          <div><h2 className="h2">{title}</h2><p className="sub-p">{text}</p></div>
        </div>
        <div className="biz">
          {items.map((b, i) => (
            <div className="dec" key={b.title}>
              <span className="n" aria-hidden="true">{String.fromCharCode(65 + i)}</span>
              <h3>{b.title}</h3>
              <p>{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
