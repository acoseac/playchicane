import Link from "next/link";

export default function NotFound() {
  return (
    <header className="page-head" style={{ paddingBottom: 120 }}>
      <div className="wrap">
        <h1>You missed the braking point</h1>
        <p className="lede">There is no page here.</p>
        <div className="actions">
          <Link className="btn" href="/">
            Back to the track <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
