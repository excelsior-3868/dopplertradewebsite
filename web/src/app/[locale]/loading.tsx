// Shown while a page that is not cached yet renders on the server.
export default function Loading() {
  return (
    <div className="ldg" role="status" aria-live="polite">
      <span className="spin" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
