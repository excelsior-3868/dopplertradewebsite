import Link from "next/link";

export default function NotFound() {
  return (
    <div className="sec">
      <div className="wrap" style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: 40 }}>Page not found</h1>
        <p className="muted" style={{ margin: "12px 0 28px" }}>That page doesn’t exist. Try the home page or the menu.</p>
        <Link className="btn" href="/en">Go to the home page</Link>
      </div>
    </div>
  );
}
