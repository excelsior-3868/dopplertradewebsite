// One short headline and one line of context. Replaces the old banner on every main page.
export default function PageHead({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="ph-top">
      <div className="wrap">
        <header className="ph-head">
          <h1>{title}</h1>
          {sub ? <p>{sub}</p> : null}
        </header>
      </div>
    </div>
  );
}
