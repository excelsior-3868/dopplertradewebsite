// Unlike a layout, a template is re-created on every navigation, so the page area replays this
// entrance animation each time while the header and footer stay put.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="pgin">{children}</div>;
}
