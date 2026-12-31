import { PageShell } from "./PageShell";

export function ProsePage({
  crumbs,
  kicker,
  title,
  lede,
  share,
  children,
}: {
  crumbs: { href?: string; label: string }[];
  kicker: string;
  title: string;
  lede?: string;
  /** false: no share bar (legal pages, which nobody passes on). */
  share?: false;
  children: React.ReactNode;
}) {
  return (
    <PageShell crumbs={crumbs} kicker={kicker} title={title} lede={lede ? <p>{lede}</p> : undefined} share={share}>
      <div className="article-body max-w-2xl">{children}</div>
    </PageShell>
  );
}
