import Link from "next/link";
export default function NotFound() {
  return (
    <section className="container page-heading">
      <span className="eyebrow">A small detour</span>
      <h1>This road ends here.</h1>
      <p>We couldn’t find that page. Let’s get you back on track.</p>
      <Link className="button" href="/">
        Back to home
      </Link>
    </section>
  );
}
