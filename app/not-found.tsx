import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main id="main" className="not-found-page">
      <span>404 / PAGE NOT FOUND</span>
      <h1>
        This page moved
        <br />
        <em>or never existed.</em>
      </h1>
      <p>Return to the portfolio to continue exploring Kamohelo&apos;s experience and work.</p>
      <Link href="/" className="button button-dark">
        <ArrowLeft size={16} />
        Back to homepage
      </Link>
    </main>
  );
}
